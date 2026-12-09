/**
 * The mode rail's id vocabulary and display order. Extracted from ModeRail.tsx
 * so the rail-layout preference store can own the vocabulary without a
 * component import; ModeRail re-exports the constants it renders.
 */

import type { AppModeId } from '@deepseek-ai/dsh-client-ui-layout/client'

/** The rail's mode ids, in display order (top-down, WeChat-desktop style; 'work' temporarily hidden). */
const RAIL_MODE_ORDER = [
  'code', 'bot', 'chat', 'contacts', 'video', 'image', 'browser', 'appstore', 'knowledge', 'course', 'collections',
  'drive',
  'assets', 'search', 'token-plan',
] as const satisfies readonly AppModeId[]

/** Rail entry order (top-down). */
export const MODE_ORDER: readonly AppModeId[] = RAIL_MODE_ORDER

/** Mode pinned beside Settings at the bottom of the rail. */
export const PINNED_MODE: AppModeId = 'token-plan'

/**
 * The modes the user may show, hide, and reorder through the rail's customize
 * dialog. The pinned mode stays fixed: it is the bottom cluster's member, not
 * one of the top icons the dialog manages.
 */
export const CUSTOMIZABLE_MODES: readonly RailModeId[]
  = RAIL_MODE_ORDER.filter(id => id !== PINNED_MODE)

/** A mode id the customize dialog manages (the non-pinned rail vocabulary). */
export type RailModeId = Exclude<(typeof RAIL_MODE_ORDER)[number], 'token-plan'>

/**
 * Modes the rail always shows: the product's core surfaces. The customize
 * dialog cannot uncheck them, the store refuses to hide them, and a
 * rehydrated blob that hides one is clamped back to visible. Bot is one of
 * them: its cell is the product's only entry to the persona-bot surface.
 */
export const FIXED_MODES: readonly RailModeId[] = ['code', 'bot', 'image', 'video', 'knowledge', 'assets']

/** Whether the mode is fixed (always rendered, not hideable). */
export function isFixedMode(mode: RailModeId): boolean {
  return FIXED_MODES.includes(mode)
}

/**
 * Modes temporarily withdrawn from the UI: Chat, Contacts, App Store,
 * Courses and Search. This is a display-layer switch, not a removal: every
 * id stays in the rail vocabulary, its rail entry stays registered in
 * its owning plugin, its page and locale copy stay shipped, and the layout
 * preference still carries the id (including the user's order and visibility
 * choice). Only the rail seat and the customize-dialog row are filtered out.
 *
 * Re-enabling a mode is a one-line change — drop its id from this array —
 * with no re-registration, no migration and no lost preference: it comes
 * back in its shipped position through the vocabulary that never changed.
 */
export const SUSPENDED_RAIL_MODES: readonly RailModeId[] = [
  'chat', 'contacts', 'appstore', 'course', 'search',
]

/** Whether a mode is temporarily withdrawn from the rail and its customize dialog. */
export function isSuspendedRailMode(mode: RailModeId): boolean {
  return SUSPENDED_RAIL_MODES.includes(mode)
}

/**
 * Hideable modes the shipped layout shows besides the fixed set. It is empty:
 * the product ships App Store and every other hideable mode hidden, and the
 * customize dialog (plus Settings → Sidebar for the sidebar row) is the user's
 * way to bring one back. A future mode that must be promoted on first run adds
 * its id here and bumps the rail-layout revision.
 */
export const SHIPPED_VISIBLE_MODES: readonly RailModeId[] = []

/**
 * The shipped layout's visible set: the fixed modes only, in rail order. Every
 * hideable mode — App Store and Search included — starts hidden and is turned
 * on from the customize dialog.
 */
export const DEFAULT_VISIBLE_MODES: readonly RailModeId[]
  = CUSTOMIZABLE_MODES.filter(id => isFixedMode(id) || SHIPPED_VISIBLE_MODES.includes(id))

/** The shipped layout's hidden set: the hideable modes outside {@link DEFAULT_VISIBLE_MODES}. */
export const DEFAULT_HIDDEN: readonly RailModeId[]
  = CUSTOMIZABLE_MODES.filter(id => !DEFAULT_VISIBLE_MODES.includes(id))

/** How many top-group entries the rail shows before the user customizes it. */
export const DEFAULT_VISIBLE_COUNT = DEFAULT_VISIBLE_MODES.length

/** The customizable mode ids as a set, for slot-key narrowing. */
const CUSTOMIZABLE_IDS: ReadonlySet<string> = new Set<string>(CUSTOMIZABLE_MODES)

/**
 * Narrow a keyed slot entry key to the customizable vocabulary.
 * @param value - a `mode.rail.entry` registration key.
 * @returns whether the key names a mode the customize dialog manages.
 */
export function isRailModeId(value: string): value is RailModeId {
  return CUSTOMIZABLE_IDS.has(value)
}

/**
 * The mode the frame returns to when the user hides the active entry — the
 * Code workbench (the placeholder pages point users back at the rail, so the
 * stranding guard lands there). Mirror of ui-layout's `MODE_DEFAULT`, local
 * because client bundle purity forbids cross-plugin value imports.
 */
export const FALLBACK_MODE: AppModeId = 'code'
