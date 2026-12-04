/**
 * Two OEM brands must never collide when installed side by side.
 *
 * The pair checked here is every brand this repository ships, not only the
 * shipped one: two installed applications that share an app id inherit each
 * other's install directory and uninstall entry, a shared home or userData
 * directory mixes credentials and sessions, a shared protocol or command
 * silently replaces the other product's handler, and an overlapping port block
 * makes the second launch fail with `EADDRINUSE`.
 */

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { BRAND_DIRECTORY, brandPortCollisions, readBrands, shippedBrand } from '../scripts/brand-manifest.mjs'
import {
  DESKTOP_AUTO_UPDATE_BRAND,
  resolveDesktopAutoUpdateConfig,
} from '@deepseek-ai/dsh-desktop-publisher/desktop-auto-update-environment.mjs'

/** Every installed identity field two brands cannot share. */
const IDENTITY_FIELDS = [
  'appId',
  'releaseRepository',
  'productName',
  'executableName',
  'protocol',
  'commandName',
  'registryKey',
  'updaterCacheDirName',
  'artifactPrefix',
  'webPort',
] as const

it('gives every shipped brand a disjoint installed identity', () => {
  const brands = readBrands(BRAND_DIRECTORY)
  expect(brands.length).toBeGreaterThan(1)
  for (const [index, first] of brands.entries()) {
    for (const second of brands.slice(index + 1)) {
      for (const field of IDENTITY_FIELDS) {
        expect(first.desktop[field], `${first.key} vs ${second.key}: desktop.${field}`).not.toBe(second.desktop[field])
      }
      expect(first.home.dirName, `${first.key} vs ${second.key}: home.dirName`).not.toBe(second.home.dirName)
      expect(brandPortCollisions([first, second]), `${first.key} vs ${second.key}: port blocks`).toEqual([])
    }
  }
})

it('keeps each brand on its own Deploy update stream', () => {
  // One feed prefix holds exactly one `latest` pointer. Two brands resolving under
  // one prefix are offered each other's releases, and installing the newer one
  // replaces the other product, so the prefix is part of the installed identity.
  const shipped = shippedBrand()
  const siblings = readBrands(BRAND_DIRECTORY).filter(brand => brand.key !== shipped.key)
  const prefixFor = (key: string | undefined): string => {
    const env: NodeJS.ProcessEnv = { DSH_DESKTOP_AUTO_UPDATE_ENV: 'production' }
    if (key !== undefined) env[DESKTOP_AUTO_UPDATE_BRAND] = key
    return resolveDesktopAutoUpdateConfig(env, 'win32', 'x64').keyPrefix
  }
  const shippedPrefix = prefixFor(undefined)
  expect(shippedPrefix).toBe('dsh-desk/feeds/win-x64')
  const seen = new Set([shippedPrefix])
  for (const brand of siblings) {
    const prefix = prefixFor(brand.key)
    expect(prefix, `${brand.key} shares the shipped update stream`).not.toBe(shippedPrefix)
    expect(seen.has(prefix), `${brand.key} shares another brand's update stream`).toBe(false)
    seen.add(prefix)
  }
})

it('never lets an uninstaller fall back to another application\'s command keys', () => {
  // `uninstall.nsh` carries upstream's `!define /ifndef` fallbacks
  // (`Software\DeepSeekHarness\Command`, `Software\Classes\dsh`). The packaging
  // adapter always defines the brand's own first, so the fallbacks are
  // unreachable; a brand whose keys would match them is the defect this checks.
  for (const brand of readBrands(BRAND_DIRECTORY)) {
    expect(`Software\\${brand.desktop.registryKey}\\Command`).not.toBe('Software\\DeepSeekHarness\\Command')
    expect(`Software\\Classes\\${brand.desktop.protocol}`).not.toBe('Software\\Classes\\dsh')
  }
})

it('ships an OEM profile that declares each second brand its own copy and callback', () => {
  const shipped = shippedBrand()
  for (const brand of readBrands(BRAND_DIRECTORY)) {
    if (brand.key === shipped.key) continue
    const profile = JSON.parse(readFileSync(join(BRAND_DIRECTORY, `${brand.key}.oem.json`), 'utf8')) as {
      brand?: { name?: unknown }
      sdkwork?: { iamRedirectUri?: unknown }
    }
    // A second brand may reuse the product name (the aidaxuesheng OEM does), but the
    // profile must declare it explicitly instead of inheriting the shipped default.
    expect(profile.brand?.name).toBe(brand.displayName)
    expect(profile.sdkwork?.iamRedirectUri).toBe(`${brand.desktop.protocol}://auth/callback`)
    expect(profile.sdkwork?.iamRedirectUri).not.toBe(`${shipped.desktop.protocol}://auth/callback`)
  }
})
