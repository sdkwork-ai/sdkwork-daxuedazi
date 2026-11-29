import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { WELCOME_MARKS, renderProductMark } from '../scripts/product-mark.mjs'

/**
 * The welcome window's two rasters are renderings of the canonical product mark,
 * not separately maintained artwork: a stale hand-added hero once shipped the
 * old BirdCoder bird beside the 学伴AI lockup mark. Re-render from
 * `apps/web/public/favicon.png` and compare pixels so a merge, a manual edit, or
 * an OEM build cannot make the sign-in surface disagree with the app icon.
 */
const APP_ROOT = fileURLToPath(new URL('..', import.meta.url))

describe('welcome marks', () => {
  for (const { file, size } of WELCOME_MARKS) {
    it(`${file} is the canonical product mark at ${size}px`, async () => {
      const committed = await sharp(readFileSync(join(APP_ROOT, 'renderer', 'assets', file)))
        .raw()
        .toBuffer({ resolveWithObject: true })
      const expected = await sharp(await renderProductMark(size))
        .raw()
        .toBuffer({ resolveWithObject: true })

      expect([committed.info.width, committed.info.height]).toEqual([size, size])
      expect(committed.info.channels).toBe(expected.info.channels)
      expect(committed.data.equals(expected.data)).toBe(true)
    })
  }
})
