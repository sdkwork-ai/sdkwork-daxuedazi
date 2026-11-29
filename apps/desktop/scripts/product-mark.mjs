/**
 * Render the shipped product mark from the one canonical raster.
 *
 * `apps/web/public/favicon.png` is the single product mark (see AGENTS.md →
 * "OEM startup icon (merge-stable contract)"). Every desktop raster — the app
 * icons, the About-panel images, and both welcome rasters — is derived from it
 * here, so no launch or sign-in surface can disagree with another after a merge
 * or an OEM build. `generate-icons` writes these rasters; the welcome-marks spec
 * re-renders them and fails when a committed file drifts.
 */

import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const APP_ROOT = fileURLToPath(new URL('..', import.meta.url))

/** Canonical product mark; the only image every launch surface derives from. */
export const SOURCE_ICON = join(APP_ROOT, '..', 'web', 'public', 'favicon.png')

/** Welcome-window lockup icon size (40 CSS px at 2x). */
export const WELCOME_MARK_SIZE = 80

/** Signed-out landing hero size (112 CSS px at 2x). */
export const WELCOME_HERO_SIZE = 224

/** The two welcome rasters, in the directory the welcome page resolves. */
export const WELCOME_MARKS = Object.freeze([
  Object.freeze({ file: 'welcome-bird.png', size: WELCOME_MARK_SIZE }),
  Object.freeze({ file: 'welcome-bird-2x.png', size: WELCOME_HERO_SIZE }),
])

/**
 * Render the product mark as a square RGBA PNG at `size`.
 * @param {number} size - Square edge length in pixels.
 * @returns {Promise<Buffer>} Encoded PNG, trimmed and centered.
 */
export async function renderProductMark(size) {
  return sharp(SOURCE_ICON)
    .trim()
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
}
