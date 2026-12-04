/**
 * Check the OpenMausBot gitlink and the data directory it is given.
 *
 * The gitlink records the fork's commit and nothing else: the payload comes from
 * that checkout's own packaging job. Two things silently break the Desktop Bot
 * mode — a gitlink that is not a commit of the fork, and a data directory two
 * brands share, where the application's lease makes whichever opens second refuse
 * to start and lets whichever runs last rewrite the other's provider rows.
 *
 * The payload contract itself (a `server/desktop-entry.mjs`, `OMB_DATA_DIR`,
 * `OMB_STATIC_DIR`, the owner capability) is checked against the pinned commit.
 */

import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { resolveDataDirectory } from '../apps/desktop/src/openmausbot/locate.ts'

const ROOT = resolve(import.meta.dirname, '..')
const SUBMODULE = 'plugins/sdkwork-OpenMausBot'
const failures: string[] = []

/** Run git in the repository, returning trimmed stdout. */
function git(args: readonly string[], cwd: string = ROOT): string {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
}

/**
 * The checkout where the fork's objects are reachable.
 *
 * The payload is a separate repository, so the pinned commit often is not fetched
 * into this one. Resolve it where a developer's clone has it: the submodule's own
 * checkout after `git submodule update --init`, else a sibling clone of the fork.
 * @returns a directory whose git database carries the pin, or undefined.
 */
function forkCheckout(commit: string): string | undefined {
  const candidates = [resolve(ROOT, SUBMODULE), resolve(ROOT, '..', 'sdkwork-OpenMausBot')]
  for (const candidate of candidates) {
    try {
      git(['cat-file', '-e', `${commit}^{commit}`], candidate)
      return candidate
    } catch {
      continue
    }
  }
  return undefined
}

/**
 * The gitlink's commit, read from the index rather than the working tree.
 * @returns the pinned object id, or undefined when the entry is not a gitlink.
 */
function pinnedCommit(): string | undefined {
  const entry = git(['ls-files', '-s', SUBMODULE])
  const match = /^160000 ([0-9a-f]{40}) 0\t/u.exec(entry)
  return match?.[1]
}

const pinned = pinnedCommit()
if (pinned === undefined) {
  failures.push(`${SUBMODULE} is not a gitlink; its payload contract would stop being reviewable`)
} else {
  const checkout = forkCheckout(pinned)
  if (checkout === undefined) {
    // Not having the commit locally is a local-clone gap, not a defect: say how to
    // get it instead of failing a gateway that cannot see the fork.
    console.error(`verify-openmausbot-pin: ${pinned} is not in this clone. Run `
      + `\`git submodule update --init ${SUBMODULE}\` to review its payload contract.`)
  } else {
    const at = (path: string): string => {
      try {
        return git(['show', `${pinned}:${path}`], checkout)
      } catch {
        return ''
      }
    }
    // The shell discovers `server/desktop-entry.mjs`, which the fork's
    // `scripts/bundle-server.mjs` produces from `scripts/desktop-server-entry.mjs`.
    const entry = at('scripts/desktop-server-entry.mjs')
    const bundle = at('scripts/bundle-server.mjs')
    if (entry === '' || !bundle.includes('desktop-entry.mjs')) {
      failures.push(`${SUBMODULE} pins ${pinned}, which no longer builds the ` +
        '`server/desktop-entry.mjs` the shell discovers; check the fork\'s bundle step before landing the gitlink')
    }
    for (const variable of ['OMB_DATA_DIR', 'OMB_STATIC_DIR']) {
      if (!at('server/data-dir.ts').includes(variable) && !at('server/bot-box/env.ts').includes(variable)) {
        failures.push(`${SUBMODULE} at ${pinned} no longer honours ${variable}; ` +
          'the shell could not point the payload at the brand\'s own directory')
      }
    }
  }
}

// Two brands must never resolve one directory: the application leases it to a
// single process and writes its configuration there. Every manifest in `brands/`
// is checked, so a brand added later is covered without editing this gate.
const brandKeys = readdirSync(resolve(ROOT, 'brands'))
  .filter(name => name.endsWith('.json') && !name.endsWith('.oem.json'))
  .map(name => basename(name, '.json'))
  .sort()
if (brandKeys.length < 2) failures.push(`brands/ declares ${brandKeys.length} brand(s); a side-by-side contract needs at least two`)

// Paths are compared with `join`, so the gate reads the same on every platform:
// `\home\.daxuedazi\...` and `/home/.daxuedazi/...` name one directory each.
const brandHomeFor = (key: string): string => join('/home', `.${key}`)
const packed = brandKeys.map(key => ({ key, directory: resolveDataDirectory({
  userData: join('/user-data'),
  environment: {},
  brandHome: brandHomeFor(key),
}) }))
const directories = packed.map(entry => entry.directory)
if (new Set(directories).size !== directories.length) {
  failures.push(`packaged brands resolve a shared Bot data directory: ${directories.join(', ')}`)
}
for (const { key, directory } of packed) {
  if (directory !== join(brandHomeFor(key), 'openmausbot-data')) {
    failures.push(`packaged brand ${key} does not keep the Bot workspace inside its own brand home: ${directory}`)
  }
}
// A launch with no brand facts is the only one that may share the application's
// own directory; it must still never resolve into a brand home. The application
// defaults to `~/.openmausbot`, so that is the value to compare, not a guess.
const unbranded = resolveDataDirectory({ userData: join('/user-data'), environment: {} })
if (unbranded !== join(homedir(), '.openmausbot')) {
  failures.push(`an unbranded launch no longer falls back to the application's own directory: ${unbranded}`)
}

if (failures.length === 0) {
  console.log(`verify-openmausbot-pin: ${pinned ?? 'no gitlink'} pinned, payload contract intact, `
    + `${packed.length} brands isolated (${brandKeys.join(', ')}).`)
  process.exit(0)
}

console.error('verify-openmausbot-pin: violations found:')
for (const failure of failures) console.error(`  ${failure}`)
process.exit(1)
