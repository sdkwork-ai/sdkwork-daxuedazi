/**
 * The single rendering of the shipped product mark, shared by `generate-icons`
 * and the welcome-marks regression spec.
 *
 * Every desktop raster derives from `apps/web/public/favicon.png`; keeping the
 * rendering here means the app icons, the About-panel images, and both welcome
 * rasters can never be produced by two different formulas.
 */

/** Canonical product mark; the only image every launch surface derives from. */
export const SOURCE_ICON: string

/** Welcome-window lockup icon size (40 CSS px at 2x). */
export const WELCOME_MARK_SIZE: number

/** Signed-out landing hero size (112 CSS px at 2x). */
export const WELCOME_HERO_SIZE: number

/** The two welcome rasters, in the directory the welcome page resolves. */
export const WELCOME_MARKS: readonly {
  readonly file: string
  readonly size: number
}[]

/**
 * Render the product mark as a square RGBA PNG at `size`.
 * @param size - Square edge length in pixels.
 * @returns Encoded PNG, trimmed and centered.
 */
export function renderProductMark(size: number): Promise<Buffer>
