/**
 * Locate the OpenMausBot application payload this shell runs.
 *
 * The payload is the application's own `resources` tree: the server entry the
 * runtime forks, and the UI it serves. A build that stages one owns the exact
 * version it was tested with, so a bundled payload always wins over an installed
 * application; the installed locations exist so a development checkout runs
 * against whatever the person already has.
 */

import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

/** Environment variable naming the application resources directory explicitly. */
export const OPENMAUSBOT_RESOURCES_ENV = 'DSH_DESKTOP_OPENMAUSBOT_RESOURCES'

/** Environment variable naming the data directory the runtime owns. */
export const OPENMAUSBOT_DATA_ENV = 'DSH_DESKTOP_OPENMAUSBOT_DATA'

/**
 * Environment variable naming the built UI the server serves.
 *
 * An installed application ships its own `ui`; a build that carries a patched
 * one (this fork's, for instance) points the server at it with this variable.
 */
export const OPENMAUSBOT_UI_ENV = 'DSH_DESKTOP_OPENMAUSBOT_UI'

/**
 * The server entry's path inside an OpenMausBot resources tree.
 *
 * An unpacked application directory holds it one level deeper, so both layouts
 * are accepted: the staging step may copy either the application directory or its
 * `resources` subtree.
 */
const SERVER_ENTRY = join('server', 'desktop-entry.mjs')

/**
 * Resolve the resources tree inside one candidate root.
 * @param root - application directory or its `resources` subtree.
 * @returns the directory holding the server entry, or undefined.
 */
function resourcesUnder(root: string): string | undefined {
  if (existsSync(join(root, SERVER_ENTRY))) return root
  const nested = join(root, 'resources')
  return existsSync(join(nested, SERVER_ENTRY)) ? nested : undefined
}

/**
 * Install locations of the OpenMausBot application, most specific first.
 * @param environment - launch environment (the Windows path reads `LOCALAPPDATA`).
 * @returns candidate resources directories.
 */
function installedResources(environment: NodeJS.ProcessEnv): string[] {
  const candidates: string[] = []
  const localAppData = environment.LOCALAPPDATA
  if (localAppData !== undefined && localAppData !== '') {
    candidates.push(join(localAppData, 'Programs', 'openmausbot', 'resources'))
  }
  candidates.push('/Applications/OpenMausBot.app/Contents/Resources')
  candidates.push(join('/opt', 'OpenMausBot', 'resources'))
  return candidates
}

/**
 * Resolve the OpenMausBot resources tree this shell runs.
 *
 * Order: an explicit override, then a bundled payload, then an installed
 * application. The override is how a development launch points at a checkout's
 * own build.
 * @param options - packaged flag, `process.resourcesPath`, and the environment.
 * @returns the resources directory, or undefined when this machine has none.
 */
export function resolveResources(options: {
  readonly packaged: boolean
  readonly resourcesPath: string
  readonly environment: NodeJS.ProcessEnv
}): string | undefined {
  const explicit = options.environment[OPENMAUSBOT_RESOURCES_ENV]?.trim()
  if (explicit !== undefined && explicit !== '') {
    return resourcesUnder(explicit)
  }
  // A packaged shell stages the payload beside its own resources. An unpackaged
  // one cannot use this location at all: Electron reports this checkout's staged
  // Electron distribution as `process.resourcesPath`, so the development launcher
  // names its payload through `OPENMAUSBOT_RESOURCES_ENV` instead.
  const bundled = join(options.resourcesPath, 'runtime', 'openmausbot')
  const staged = options.packaged ? resourcesUnder(bundled) : undefined
  if (staged !== undefined) return staged
  for (const candidate of installedResources(options.environment)) {
    const resolved = resourcesUnder(candidate)
    if (resolved !== undefined) return resolved
  }
  return undefined
}

/**
 * The server entry inside a resolved resources tree.
 * @param resources - resources directory from {@link resolveResources}.
 * @returns the absolute fork target.
 */
export function serverEntryFor(resources: string): string {
  return join(resources, SERVER_ENTRY)
}

/**
 * The built UI the server serves, inside a resolved resources tree.
 *
 * The application's own shell points its server at this directory through
 * `OMB_STATIC_DIR`; without it the server answers `no route: GET /` because it
 * has no page to send.
 * @param resources - resources directory from {@link resolveResources}.
 * @returns the absolute UI directory.
 */
export function staticDirectoryFor(resources: string): string {
  return join(resources, 'ui')
}

/**
 * The UI directory the server serves.
 * @param resources - resources directory from {@link resolveResources}.
 * @param environment - launch environment, which may name a built UI instead.
 * @returns the absolute UI directory.
 */
export function resolveStaticDirectory(resources: string, environment: NodeJS.ProcessEnv): string {
  const named = (environment[OPENMAUSBOT_UI_ENV] ?? '').trim()
  return named === '' ? staticDirectoryFor(resources) : named
}

/**
 * The data directory the runtime owns.
 *
 * A packaged shell keeps it inside its own brand home (`~/.<home.dirName>`), so
 * two installed brands never share one application's bots, configuration or
 * browser profiles. Sharing `~/.openmausbot` would make them fight over the
 * lease — whichever opens second refuses to start — and let whichever runs last
 * rewrite the other's provider rows and `bots.json`. The directory name still
 * defaults to electron's own, so a build that carries no brand facts keeps the
 * installed application's workspace.
 * @param options - desktop user-data directory, environment, and the directory name to use.
 * @returns the absolute data directory.
 */
export function resolveDataDirectory(options: {
  readonly userData: string
  readonly environment: NodeJS.ProcessEnv
  readonly name?: string
  /**
   * The brand home (`~/.<home.dirName>`) this shell owns.
   *
   * The packaged workspace lives under it. Absent brand facts fall back to the
   * application's own `~/.openmausbot`.
   */
  readonly brandHome?: string | undefined
  /**
   * Whether this launch keeps its own workspace instead of the person's.
   *
   * A data directory is leased to one process at a time, so two environments
   * running side by side (a packaged release and a development lane, say) would
   * fight over one workspace and one of them would refuse to start. A lane that
   * declares its data directory gets its own; everything else shares the
   * application's, so the person still sees one workspace.
   */
  readonly separate?: boolean
}): string {
  const explicit = options.environment[OPENMAUSBOT_DATA_ENV]?.trim()
  if (explicit !== undefined && explicit !== '') return explicit
  const name = options.name ?? 'openmausbot-data'
  if (options.separate === true) return join(options.userData, name)
  const brandHome = options.brandHome?.trim()
  if (brandHome !== undefined && brandHome !== '') return join(brandHome, name)
  // No brand facts: `electron/main.mjs` defaults to `~/.openmausbot`, so matching
  // it is what makes the embedded surface the installed application's workspace.
  // That is also the directory every unbranded launch shares, which is why a
  // branded shell never reaches this arm.
  return options.name === undefined
    ? join(homedir(), '.openmausbot')
    : join(options.userData, options.name)
}
