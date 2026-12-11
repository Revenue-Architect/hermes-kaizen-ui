import { APPEARANCE_AREAS, THEMES_AREA, ToggleRow } from '@hermes/plugin-sdk';
import { useSyncExternalStore } from 'react';
import { jsx } from 'react/jsx-runtime';

// KaizenOS's console palette, adapted to Desktop's existing theme roles.
// CSS and an OFL-licensed variable font are embedded by build.mjs.
const themeCSS = /* EMBED_CSS */ '';

export const kaizenTheme = {
  name: 'kaizen',
  label: 'Kaizen',
  description: 'Woday-inspired calm workspace: dark navigation, paper and charcoal canvases, native Hermes workflows.',
  colors: {
    "background": "#ffffff",
    "foreground": "#252622",
    "card": "#ffffff",
    "cardForeground": "#252622",
    "muted": "#f1f1ee",
    "mutedForeground": "#66695f",
    "popover": "#ffffff",
    "popoverForeground": "#252622",
    "primary": "#ce4436",
    "primaryForeground": "#ffffff",
    "secondary": "#f1f1ee",
    "secondaryForeground": "#252622",
    "accent": "#f8e9e5",
    "accentForeground": "#b1372b",
    "border": "#e7e7e2",
    "input": "#e7e7e2",
    "ring": "#b1372b",
    "midground": "#252622",
    "midgroundForeground": "#ffffff",
    "composerRing": "#b1372b",
    "destructive": "#b4231b",
    "destructiveForeground": "#ffffff",
    "sidebarBackground": "#101111",
    "sidebarBorder": "#2c2e2b",
    "userBubble": "#efefec",
    "userBubbleBorder": "#efefec"
  },
  darkColors: {
    "background": "#1b1d1b",
    "foreground": "#e7eae1",
    "card": "#1b1d1b",
    "cardForeground": "#e7eae1",
    "muted": "#272a26",
    "mutedForeground": "#a1a698",
    "popover": "#1b1d1b",
    "popoverForeground": "#e7eae1",
    "primary": "#d75143",
    "primaryForeground": "#ffffff",
    "secondary": "#272a26",
    "secondaryForeground": "#e7eae1",
    "accent": "#3b2925",
    "accentForeground": "#f08677",
    "border": "#343830",
    "input": "#343830",
    "ring": "#f08677",
    "midground": "#e7eae1",
    "midgroundForeground": "#1b1d1b",
    "composerRing": "#f08677",
    "destructive": "#f19588",
    "destructiveForeground": "#1b1d1b",
    "sidebarBackground": "#101111",
    "sidebarBorder": "#2c2e2b",
    "userBubble": "#2a2d28",
    "userBubbleBorder": "#2a2d28"
  },
  typography: {
    fontSans: '"Kaizen Hanken", "Hanken Grotesk", "Segoe UI", sans-serif',
    fontMono: '"JetBrains Mono", "Cascadia Code", Consolas, monospace',
    baseSize: '16px', lineHeight: '1.5', letterSpacing: '-0.01em'
  },
  customCSS: themeCSS + "\n/* Kaizen chat, quiet: a calmer chat for the Kaizen theme.\n   Measured against DeepSeek Harness's chat (MIT, (c) 2026 DeepSeek): a slight user\n   bubble, tool calls as plain grey lines, a borderless composer card with a\n   soft shadow. Everything outside the chat stays the Kaizen theme.\n\n   Hooks are Hermes's documented data-slot attributes. The three class hooks\n   (.composer-human-message, .uppercase, the diff colours) are not a contract;\n   if an upgrade renames them, that one rule stops applying and nothing else\n   breaks. */\n\n:root[data-hermes-theme=\"kaizen\"] {\n  --kq-rule: var(--kaizen-line);\n  --kq-elev: 0 0 0 1px rgb(0 0 0 / 0.06), 0 4px 16px rgb(0 0 0 / 0.04), 0 0 24px rgb(0 0 0 / 0.03);\n  --kq-elev-focus: 0 0 0 1px rgb(0 0 0 / 0.14), 0 4px 16px rgb(0 0 0 / 0.05), 0 0 24px rgb(0 0 0 / 0.03);\n  --ui-chat-bubble-background: transparent;\n}\n\n:root[data-hermes-theme=\"kaizen\"][data-hermes-mode=\"dark\"] {\n  --kq-elev: 0 0 0 1px rgb(255 255 255 / 0.07);\n  --kq-elev-focus: 0 0 0 1px rgb(255 255 255 / 0.16);\n}\n\n/* ---- Reading column ----------------------------------------------------\n   Hermes sets the chat column (transcript, composer, intro) to 100% of the\n   window, so lines ran ~200 characters. 46rem keeps prose centred at a\n   readable length; narrow windows still fill. */\n:root[data-hermes-theme=\"kaizen\"]:not([data-onboarding-demo]) {\n  --composer-width: 46rem;\n}\n\n/* ---- Your messages: a slight bubble ------------------------------------\n   Kamran asked for the bubble back (2026-11-12), kept quiet: a faint opaque\n   fill and a soft radius, no border, no shadow, no left rule. Opaque so the\n   sticky prompt stays readable over the transcript scrolling behind it. */\n:root[data-hermes-theme=\"kaizen\"] {\n  --kq-bubble: #f4f4f6;\n  --kq-bubble-hover: #eeeef1;\n  --kq-bubble-active: #e8e8ec;\n}\n\n:root[data-hermes-theme=\"kaizen\"][data-hermes-mode=\"dark\"] {\n  --kq-bubble: #18181b;\n  --kq-bubble-hover: #1e1e21;\n  --kq-bubble-active: #242428;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] .composer-human-message {\n  background: var(--kq-bubble) !important;\n  border-color: transparent !important;\n  border-radius: 14px !important;\n  box-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  color: var(--ui-text-primary) !important;\n  transition: background-color 150ms ease;\n}\n\n/* The message is a button (click to edit): the fill carries its states. */\n@media (hover: hover) and (pointer: fine) {\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] .composer-human-message:hover {\n    background: var(--kq-bubble-hover) !important;\n  }\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] .composer-human-message:active {\n  background: var(--kq-bubble-active) !important;\n  transition: none;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] .composer-human-message:focus-visible {\n  outline: 2px solid var(--dt-ring);\n  outline-offset: 4px;\n}\n\n/* ---- Your messages scroll with the conversation ---------------------\n   Kamran asked for this (2026-11-12): Hermes pins each prompt to the top while\n   its reply scrolls, then clamps it to ~2 lines with a fade. Here a message\n   scrolls away like any chat bubble and shows in full. Theme CSS only, no\n   core change: the sticky position, the clip that hid content behind the\n   pinned bubble, and the clamp are each undone. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] {\n  position: relative !important;\n  top: auto !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-sticky-prompt-clip] {\n  clip-path: none !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] .sticky-human-clamp {\n  max-height: none !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] .sticky-human-clamp[data-clamped=\"true\"] {\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n}\n\n/* ---- Tool calls: one grey line --------------------------------------------\n   Closed rows were already plain. An open row loses its box and header rule;\n   its detail hangs off a hairline under the row instead. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"tool-block\"][data-tool-open] {\n  border-color: transparent !important;\n  border-radius: 0 !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"tool-block\"][data-tool-open] > :first-child {\n  border-bottom: 0 !important;\n  padding-inline: 0 !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"tool-block\"][data-tool-open] > :first-child + * {\n  margin-left: 0.4375rem;\n  padding: 0.25rem 0 0.375rem 0.875rem !important;\n  border-left: 1px solid var(--kq-rule);\n}\n\n/* Section labels (Search, Output…) in sentence case, not tracked capitals.\n   A hair of positive tracking keeps them legible at this small size. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"tool-block\"] .uppercase {\n  text-transform: none;\n  letter-spacing: 0.01em;\n}\n\n/* +/− line counts in muted greens and reds rather than neon. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"tool-block\"] .text-emerald-600 { color: #4d7c5f; }\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"tool-block\"] .text-rose-600 { color: #a8473f; }\n:root[data-hermes-theme=\"kaizen\"][data-hermes-mode=\"dark\"] [data-slot=\"tool-block\"] .text-emerald-600 { color: #8fb89c; }\n:root[data-hermes-theme=\"kaizen\"][data-hermes-mode=\"dark\"] [data-slot=\"tool-block\"] .text-rose-600 { color: #d99a92; }\n\n/* ---- Composer: a borderless card --------------------------------------\n   No outline, a soft two-layer shadow that firms up on focus. No red ring;\n   red stays on the send button. The fill is left to Hermes's own ladder, so\n   the card still turns translucent while you are scrolled up. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] {\n  border-radius: 20px;\n  --composer-surface-pad-x: 0.75rem;\n  --composer-surface-pad-y: 0.5rem;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"] {\n  border-color: transparent !important;\n  box-shadow: var(--kq-elev);\n  transition: box-shadow 160ms cubic-bezier(0.23, 1, 0.32, 1);\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"]:focus-within {\n  box-shadow: var(--kq-elev-focus);\n}\n\n/* More contrast asked for: give the card a real edge and the rule more ink. */\n@media (prefers-contrast: more) {\n  :root[data-hermes-theme=\"kaizen\"] {\n    --kq-rule: color-mix(in srgb, var(--ui-text-primary) 45%, transparent);\n    --kq-elev: 0 0 0 1px color-mix(in srgb, var(--ui-text-primary) 45%, transparent);\n    --kq-elev-focus: 0 0 0 1px var(--ui-text-primary);\n  }\n}\n\n/* ---- Grok Bot-style polish (2026-11-12) ---------------------------------\n   Kamran approved five changes after a look at xAI's Grok Bot: show less,\n   let the conversation carry the page. Theme CSS only.\n   1. your messages sit on the right as a sent bubble\n   2. the tool-run summary is a quiet status row with a dot (green while live)\n   3. more air between exchanges, roomier reply text, quieter headings\n   4. timestamps and durations appear on hover\n   5. a rounder composer with the Kaizen red send button */\n\n/* 1. Sent bubble, right-aligned. The box that holds the bubble shrinks to\n   the text and moves right, so the hover actions stay pinned to it. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-bubble-actions\"] [data-context-menu-skip] {\n  width: fit-content !important;\n  max-width: min(82%, 36rem) !important;\n  margin-left: auto !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] .composer-human-message {\n  border-radius: 18px 18px 6px 18px !important;\n  padding-left: 0.875rem !important;\n}\n\n/* With a mouse, the time and restore icon float just left of the bubble on\n   hover instead of covering its last words, so the bubble drops the gutter\n   it kept for them. Touch keeps Hermes's layout. */\n@media (hover: hover) and (pointer: fine) {\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] .composer-human-message {\n    padding-right: 0.875rem !important;\n  }\n\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-bubble-actions\"] [data-context-menu-skip] > div.absolute.right-2.bottom-2 {\n    right: calc(100% + 0.25rem) !important;\n    bottom: 0.25rem !important;\n    background: transparent !important;\n    padding-left: 0 !important;\n    white-space: nowrap;\n  }\n}\n\n/* 2. Tool runs: one status row led by a small dot. Grey when settled, Kaizen\n   green and softly pulsing while the run is live. Opened, the steps hang off\n   a hairline under the dot. */\n:root[data-hermes-theme=\"kaizen\"] {\n  --kq-live: #2f9e6a;\n  --kq-dot-rest: color-mix(in srgb, var(--ui-text-primary) 28%, transparent);\n}\n\n:root[data-hermes-theme=\"kaizen\"][data-hermes-mode=\"dark\"] {\n  --kq-live: #5cc28f;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-tool-summary] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.5rem;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-tool-summary]::before {\n  content: \"\";\n  flex: none;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  margin-top: calc((var(--conversation-line-height, 1.25rem) - 6px) / 2);\n  margin-left: 1px;\n  background: var(--kq-dot-rest);\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-tool-summary] > * {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-tool-summary]:has(.shimmer)::before {\n  background: var(--kq-live);\n  animation: kq-live-dot 1.6s ease-in-out infinite;\n}\n\n/* The pulse stays inside the dot's own box: the tool block clips overflow,\n   so a glow ring around it got cut off at the left edge. */\n@keyframes kq-live-dot {\n  50% { opacity: 0.35; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  :root[data-hermes-theme=\"kaizen\"] [data-tool-summary]:has(.shimmer)::before { animation: none; }\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"tool-block\"][data-tool-group] > [data-tool-summary] ~ div {\n  margin-left: 3.5px;\n  padding-left: 0.875rem;\n  border-left: 1px solid var(--kq-rule);\n}\n\n/* 3. Rhythm: a clear gap between exchanges, a tight one inside an exchange,\n   roomier reply text, and headings that mark a section without shouting. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_message-group\"] {\n  padding-bottom: 1.75rem !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_user-message-root\"] {\n  padding-bottom: 0.75rem !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_assistant-message-content\"] {\n  --dt-line-height: 1.62;\n  --paragraph-gap: 0.8rem;\n  line-height: 1.62;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_assistant-message-content\"] .aui-md :is(h1, h2, h3, h4) {\n  color: inherit;\n  font-weight: 650;\n  letter-spacing: -0.006em;\n  line-height: 1.35;\n  margin-block: 1.4rem 0.3rem;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_assistant-message-content\"] .aui-md h1 { font-size: 1.125em; }\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_assistant-message-content\"] .aui-md h2 { font-size: 1.06em; }\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_assistant-message-content\"] .aui-md :is(h3, h4) { font-size: 1em; }\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_assistant-message-content\"] .aui-md > :first-child,\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"aui_assistant-message-content\"] .aui-md > :first-child > :first-child {\n  margin-top: 0;\n}\n\n/* 4. Meta on demand: timestamps and turn durations wait for the pointer.\n   Space stays reserved, so nothing shifts when they appear. Touch keeps\n   them visible. */\n@media (hover: hover) and (pointer: fine) {\n  :root[data-hermes-theme=\"kaizen\"] :is([data-slot=\"aui_assistant-message-root\"], [data-slot=\"aui_user-message-root\"]) :is([data-slot=\"timeline-timestamp\"], [data-slot=\"aui_turn-duration\"]) {\n    opacity: 0;\n    transition: opacity 140ms ease-out;\n  }\n\n  :root[data-hermes-theme=\"kaizen\"] :is([data-slot=\"aui_assistant-message-root\"], [data-slot=\"aui_user-message-root\"]):is(:hover, :focus-within) :is([data-slot=\"timeline-timestamp\"], [data-slot=\"aui_turn-duration\"]) {\n    opacity: 1;\n  }\n}\n\n/* 5. Composer: a rounder card and the Kaizen red send button. */\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] {\n  border-radius: 24px !important;\n  --composer-surface-pad-x: 0.875rem;\n  --composer-surface-pad-y: 0.625rem;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"] {\n  border-radius: 24px !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] button[type=\"submit\"] {\n  background: var(--kaizen-brand) !important;\n  color: #ffffff !important;\n  transition: background-color 140ms ease, transform 120ms ease;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] button[type=\"submit\"]:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--kaizen-brand) 88%, #000) !important;\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] button[type=\"submit\"]:active:not(:disabled) {\n  transform: scale(0.94);\n}\n\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] button[type=\"submit\"]:disabled {\n  background: color-mix(in srgb, var(--kaizen-brand) 30%, transparent) !important;\n}\n\n/* Woday-inspired chat finishing layer. Unpinned prompts and tool details\n   deliberately retain all previously approved quiet-chat behavior. */\n:root[data-hermes-theme=\"kaizen\"]:not([data-onboarding-demo]) { --composer-width: 44rem; }\n:root[data-hermes-theme=\"kaizen\"] {\n  --kq-bubble: #efefec;\n  --kq-bubble-hover: #e9eae5;\n  --kq-bubble-active: #e3e4de;\n  --kq-rule: var(--kaizen-line);\n  --kq-elev: none;\n  --kq-elev-focus: 0 0 0 1px var(--kaizen-brand-ink);\n}\n:root[data-hermes-theme=\"kaizen\"][data-hermes-mode=\"dark\"] {\n  --kq-bubble: #2a2d28;\n  --kq-bubble-hover: #31352e;\n  --kq-bubble-active: #383c34;\n  --kq-elev: none;\n  --kq-elev-focus: 0 0 0 1px var(--kaizen-brand-ink);\n}\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"],\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"] { border-radius: 18px !important; }\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"] {\n  background-color: var(--kaizen-soft) !important;\n  border-color: transparent !important;\n  box-shadow: none;\n}\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"]:focus-within { box-shadow: var(--kq-elev-focus); }\n:root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] :is(textarea, [data-slot=\"composer-rich-input\"])::placeholder { color: var(--kaizen-muted); opacity: 1; }\n@media (max-width: 639.98px), (pointer: coarse) {\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"],\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"] { border-radius: 16px !important; }\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-root\"] button[type=\"submit\"] { min-width: 44px; min-height: 44px; }\n  :root[data-hermes-theme=\"kaizen\"] [data-tool-summary] { min-height: 44px; align-items: center; }\n  :root[data-hermes-theme=\"kaizen\"] [data-tool-summary]::before { margin-top: 0; }\n}\n@media (prefers-contrast: more) {\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"] { box-shadow: 0 0 0 1px var(--kaizen-muted); }\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"]:focus-within { box-shadow: 0 0 0 2px var(--kaizen-ink); }\n}\n@media (forced-colors: active) {\n  :root[data-kz-calm] [data-contrib-shell] { background: Canvas !important; }\n  :root[data-hermes-theme=\"kaizen\"] [data-slot=\"composer-surface\"] { background: Canvas !important; border: 1px solid CanvasText !important; }\n}\n"
};

/* Card navigation: the state behind the styles in theme.css.
 *
 * This keeps one attribute on <html> current and owns a scrim and a phone rail. It writes nothing to anything React
 * renders, so a re-render or a remounted pane can't lose the nav's state: the
 * stylesheet reads the attribute, and even input blocking is CSS. Motion is CSS
 * transitions, which retarget from the frame on screen, so reversing needs no
 * bookkeeping here.
 */
const TREE = ':is([data-contrib-shell] > div, [data-contrib-shell] [data-slot="layout-tree"]) > [data-tree-split]';
/* By its icon: a page can put its own tools in this cluster. */
const TOGGLE = '[data-titlebar-cluster="left"] button:has(.codicon-layout-sidebar-left)';
const SURFACE = '[data-tree-group]:has([data-tree-tab="sessions"]), [data-narrow-overlay].left-0';
const OVERLAY = '[data-narrow-overlay].left-0';
const ZONE = '[data-tree-group]:has([data-tree-tab="sessions"])';
/* Where focus lands on opening, best first: Sessions has rows, Bots a roster. */
const FIRST_ITEMS = ['[data-sidebar="menu-button"]:not([aria-disabled="true"])', '[data-roster-key]', '[role="tab"]'];
const PHONE = '(max-width: 639.98px)';
const REVEAL_EVENT = 'hermes:pane-toggle-reveal';
const SIDEBAR_PANE = 'chat-sidebar';
const PAGE = ':is([data-contrib-shell] > div, [data-contrib-shell] [data-slot="layout-tree"]) > [data-tree-split] > div:not(:has([data-tree-tab="sessions"]))';
const SLIDE = 'data-kz-slide';
const STAGE = '#101111';
const STAGE_INK = '#e9eae5';
/* Hermes 1.0's redesigned shell ("Portal", <html data-shell="portal">) has its own rail, sidebar and search, so
   the card nav and the restored header run only in the classic shell, and follow a live switch between the two. */
const WATCHED = ['data-hermes-theme', 'data-shell'];
const classicKaizen = root => root.getAttribute('data-hermes-theme') === 'kaizen' && root.getAttribute('data-shell') !== 'portal';

function startCardNav(ctx) {
  const root = document.documentElement;
  const phone = window.matchMedia(PHONE);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let active = false;
  let state = 'closed';
  let run = 0;
  let cancelSettle = null;
  let cancelRetry = null;
  let wrapper = null;
  let wrapperWatch = null;
  let toggleEl = null;
  let toggleWatch = null;
  let sidebarLabel = '';
  let undoing = false;
  let nativeClick = false;
  let overlaySeen = false;
  let treeNode = null;
  let yielded = false;
  let lastKey = 0;
  let settledLayoutAt = -1000;
  let openHash = '';
  let returnFocus = null;

  const scrim = document.createElement('div');
  scrim.className = 'kz-nav-scrim';
  scrim.setAttribute('aria-hidden', 'true');
  const rail = document.createElement('button');
  rail.className = 'kz-nav-rail';
  rail.type = 'button';
  rail.textContent = 'CHAT';
  rail.setAttribute('aria-label', 'Return to chat');
  /* Some pages, Today among them, leave the app's toggle out of the titlebar, and
     without it there is no way into the nav. This stands in; the stylesheet shows
     it only while the app's own is missing. */
  const standIn = document.createElement('button');
  standIn.className = 'kz-nav-toggle';
  standIn.type = 'button';
  standIn.setAttribute('aria-label', 'Show sidebar');
  standIn.append(Object.assign(document.createElement('span'), { className: 'codicon codicon-layout-sidebar-left' }));
  /* Woday-style search in the top bar. It runs the app's own palette action,
     so it exists only where the host exposes ctx.runAction. */
  const actions = typeof ctx.listActions === 'function' ? new Set(ctx.listActions().map(action => action.id)) : new Set();
  const canSearch = typeof ctx.runAction === 'function' && actions.has('nav.commandPalette');
  const search = document.createElement('button');
  search.type = 'button';
  search.className = 'kz-calm-search';
  search.setAttribute('aria-label', 'Search or run a command');
  search.title = 'Search or run a command';
  search.append(
    Object.assign(document.createElement('span'), { className: 'codicon codicon-search' }),
    Object.assign(document.createElement('span'), { className: 'kz-calm-search-label', textContent: 'Search or run a command' })
  );
  search.firstChild.setAttribute('aria-hidden', 'true');

  /* The label carries an unread count after the separator; only what's before it
     says whether the sidebar is open. */
  const sidebarState = button => (button?.getAttribute('aria-label') ?? '').split(' · ')[0];
  const live = () => active && !yielded;
  const isOpening = () => state === 'open' || state === 'opening';
  const tree = () => document.querySelector(TREE);
  const toggleButton = () => document.querySelector(TOGGLE) ?? (standIn.isConnected ? standIn : null);
  /* The Windows caption buttons are native and don't see the theme: they stay dark
     on the ink stage unless told. Their colour flips with the surface behind them. */
  /* The window captions sit on the dark stage in every state and mode. */
  const paintCaptions = () => {
    window.hermesDesktop?.setTitleBarTheme?.({ background: STAGE, foreground: STAGE_INK });
  };
  const restoreCaptions = () => {
    const style = getComputedStyle(root);
    const background = style.getPropertyValue('--dt-background').trim();
    const foreground = style.getPropertyValue('--dt-foreground').trim();
    if (background && foreground) window.hermesDesktop?.setTitleBarTheme?.({ background, foreground });
  };
  const cssMs = name => Number.parseFloat(getComputedStyle(root).getPropertyValue(name)) || 0;
  const reveal = mode => window.dispatchEvent(new CustomEvent(REVEAL_EVENT, { detail: { id: SIDEBAR_PANE, mode } }));

  /* The titlebar cluster stays put on every page and knows the platform's offsets. */
  function placeStandIn() {
    const box = document.querySelector('[data-titlebar-cluster="left"]')?.getBoundingClientRect();

    if (box) {
      standIn.style.left = `${box.left}px`;
      standIn.style.top = `${box.top}px`;
    }
  }

  function placeSearch() {
    if (!canSearch || !active) {
      search.remove();
      return;
    }
    if (!search.isConnected) document.body.append(search);
    const left = document.querySelector('[data-titlebar-cluster="left"]')?.getBoundingClientRect();
    const right = document.querySelector('[data-titlebar-cluster="right"]')?.getBoundingClientRect();
    const touch = matchMedia('(max-width: 639.98px), (pointer: coarse)').matches;
    const low = Math.max(left?.right ?? 56, standIn.isConnected ? 44 : 0) + 12;
    const high = (right?.left ?? (window.innerWidth - 160)) - 12;
    const available = high - low;
    const compact = touch || available < 230;
    const width = compact ? 44 : Math.min(360, available);
    search.hidden = available < width;
    search.classList.toggle('kz-calm-search-compact', compact);
    search.classList.toggle('kz-calm-search-touch', touch);
    search.style.setProperty('--kz-search-width', width + 'px');
    search.style.setProperty('--kz-search-min', low + 'px');
    search.style.setProperty('--kz-search-max', (high - width) + 'px');

  }

  /* Attach to the live shell. Cheap, so it runs before every command: the tree
     can remount, and the parts must sit in its stacking context to fall between
     the page and the toggle. */
  function mount() {
    const node = tree();
    const parent = node?.parentElement;

    if (!parent) {
      return false;
    }

    if (parent !== wrapper || node !== treeNode) {
      wrapper = parent;
      treeNode = node;
      wrapperWatch?.disconnect();
      wrapperWatch = new MutationObserver(onShapeChange);
      wrapperWatch.observe(parent, { childList: true });
      wrapperWatch.observe(node, { childList: true });
    }

    for (const part of [scrim, rail]) {
      if (part.parentElement !== parent) {
        parent.append(part);
      }
    }

    if (!standIn.isConnected) {
      document.body.append(standIn);
    }

    placeStandIn();
    placeSearch();
    watchToggle();
    syncLayout();
    unfold();

    return true;
  }

  function onShapeChange() {
    mount();
    syncOverlay();
  }

  /* This nav is built around Sessions on the left. With the panes flipped, stand
     down: the attribute goes, the styles with it, and the app's own layout returns. */
  function standDown() {
    closeNow();
    yielded = true;
    root.removeAttribute('data-kz-nav');
  }

  function syncLayout() {
    const zone = document.querySelector(ZONE);

    if (!active || phone.matches || !zone || !treeNode) {
      return;
    }

    const onLeft = Boolean(treeNode.firstElementChild?.contains(zone));

    if (!onLeft && !yielded) {
      standDown();
    } else if (onLeft && yielded) {
      yielded = false;
      /* Flipping back also changes the toggle's label. That isn't a command. */
      settledLayoutAt = performance.now();
      setState('closed');
    }
  }

  function watchToggle() {
    const button = toggleButton();

    if (button === toggleEl) {
      return;
    }

    toggleEl = button;
    sidebarLabel = sidebarState(button);
    toggleWatch?.disconnect();
    toggleWatch = null;

    if (button) {
      toggleWatch = new MutationObserver(onSidebarState);
      toggleWatch.observe(button, { attributes: true, attributeFilter: ['aria-label'] });
    }
  }

  /* ⌘B runs the app's own sidebar toggle, which folds the zone the nav lives in,
     and no plugin can get in first. So when the sidebar's state really changes,
     put it back through the app's own button and treat that as the toggle. It's a
     keyboard action, so it doesn't animate. At phone width the overlay follows
     the app instead. */
  function onSidebarState() {
    const label = sidebarState(toggleEl);

    if (label === sidebarLabel) {
      return;
    }

    sidebarLabel = label;

    if (undoing) {
      undoing = false;

      return;
    }

    /* Decide after the key event has finished, so lastKey has caught up. A label
       that changes with no key behind it is a language change, not a command. */
    ctx.setTimeout(() => {
      const now = performance.now();

      if (!live() || phone.matches || !document.querySelector(ZONE) || now - lastKey > 600 || now - settledLayoutAt < 400) {
        return;
      }

      undoing = true;
      ctx.setTimeout(() => {
        undoing = false;
      }, 250);
      nativeClick = true;
      toggleEl?.click();
      nativeClick = false;
      flip({ instant: true });
    }, 0);
  }

  /* A folded zone renders as a thin vertical rail with no nav in it. The fold can
     be left in saved layout, and its tab is the app's own way to restore it. */
  function unfold() {
    const zone = document.querySelector(ZONE);

    if (zone && !zone.querySelector('[data-zone-tabstrip]')) {
      zone.querySelector('[data-tree-tab="sessions"]')?.click();
    }
  }

  function setState(next) {
    state = next;
    root.setAttribute('data-kz-nav', next);
    toggleButton()?.setAttribute('aria-expanded', String(isOpening()));
  }

  /* The chat card that slides. Only a lone visible chat slides: with chats
     side by side, one card's clip and shift cannot stand in for the new
     layout, so those switch layout in one step. Other panes (the routines
     rail) never move. */
  function markSlide() {
    clearSlide();
    const page = [...document.querySelectorAll(PAGE)].find(element => element.offsetParent);
    const chats = page ? [...page.querySelectorAll('[data-tree-group]')]
      .filter(group => group.offsetParent && group.querySelector('[data-chat-surface]')) : [];

    if (chats.length !== 1) {
      return;
    }

    /* Any other visible pane wider than the routines rail would hold still
       and then jump when the margin lands; so would a card too narrow, once
       open, for the text column (it would reflow). Both switch in one step. */
    const card = chats[0];
    const others = [...page.querySelectorAll('[data-tree-group]')]
      .filter(group => group !== card && group.offsetParent && !card.contains(group) && group.getBoundingClientRect().width > 60);
    const navX = parseFloat(getComputedStyle(root).getPropertyValue('--kz-nav-page-x')) || 0;
    const column = card.querySelector('[data-slot="composer-root"]')?.getBoundingClientRect().width ?? 704;

    if (others.length || card.getBoundingClientRect().width - navX < column + 48) {
      return;
    }

    card.setAttribute(SLIDE, '');
  }

  function clearSlide() {
    document.querySelectorAll(`[${SLIDE}]`).forEach(element => element.removeAttribute(SLIDE));
  }

  function settle(target, focus) {
    cancelSettle = null;
    setState(target === 'open' ? 'open' : 'closed');
    root.removeAttribute('data-kz-nav-instant');
    clearSlide();

    if (target === 'open' && phone.matches && !overlaySeen && !document.querySelector(OVERLAY)) {
      /* It didn't appear on our side, so the panes are flipped. The app's overlay is
         open on the right; leave it, and don't leave the page away with nothing behind it. */
      standDown();

      return;
    }

    if (target !== 'open') {
      if (phone.matches) {
        reveal('close');
      }

      watchToggle();

      /* Hermes measures the page's left edge when a chat opens, and that can
         happen while the page is set aside. Its measurements refresh on resize.
         Only then: a resize with nothing to fix makes the chat re-measure and jump. */
      if (location.hash !== openHash) {
        window.dispatchEvent(new Event('resize'));
      }

      const current = document.activeElement;
      const idle = !current || current === document.body || current === toggleButton() || current.closest?.(SURFACE);

      if (focus && idle && returnFocus?.isConnected) {
        returnFocus.focus({ preventScroll: true });
      }

      returnFocus = null;
    }
  }

  function go(target, { instant = false, focus = true, touch = false } = {}) {
    const keyboard = instant;
    const opening = target === 'open';

    if (!live() || opening === isOpening() || !mount() || !live()) {
      return;
    }

    /* A press while the card is still moving is dropped: turning a keyframe
       slide round mid-way would snap the card to the other end first. */
    if (!instant && !phone.matches && (state === 'opening' || state === 'closing') && document.querySelector(`[${SLIDE}]`)) {
      return;
    }

    const id = ++run;
    cancelSettle?.();
    cancelSettle = null;

    const still = instant || reduced.matches;
    root.toggleAttribute('data-kz-nav-instant', still);
    /* Animations already running belong to something else; only the ones
       this press starts are held below. */
    const before = still || phone.matches ? null : new Set(document.getAnimations());

    if (!still && !phone.matches) {
      markSlide();
    } else {
      clearSlide();
    }

    if (opening) {
      if (state === 'closed') {
        openHash = location.hash;
        const current = document.activeElement;
        /* Opened by touch, going back to a text field would raise the keyboard. */
        const typing = current?.isContentEditable || current?.matches('input, textarea');
        returnFocus = current && current !== document.body && !(touch && typing) ? current : null;
      }

      if (phone.matches) {
        reveal('open');
      }

      setState('opening');
      if (keyboard) {
        /* The phone overlay has to render before it can take focus. */
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (id === run && isOpening()) {
            const surface = document.querySelector(SURFACE);
            FIRST_ITEMS.map(item => surface?.querySelector(item)).find(Boolean)?.focus({ preventScroll: true });
          }
        }));
      }
    } else {
      setState('closing');
    }

    let finished = false;
    const finish = () => {
      if (!finished && id === run) {
        finished = true;
        cancelSettle?.();
        settle(target, focus);
      }
    };

    /* Land when the motion really ends, not after a fixed time: opening a heavy
       chat can hold up the first frame. The timer is only a backstop, for a hidden
       window whose animations don't tick. An instant move still waits a few frames:
       the attribute that turns transitions off has to outlive the next style pass. */
    const settleOn = () => {
      const motion = still ? [] : phone.matches ? rail.getAnimations() : [...document.querySelectorAll(PAGE)]
        .flatMap(page => page.getAnimations({ subtree: true }).filter(animation => animation.transitionProperty === 'margin-left' || animation.animationName?.startsWith('kz-calm-page-')))
        .concat(document.querySelector(`[${SLIDE}]`) ? [] : (document.querySelector(ZONE)?.getAnimations() ?? [])
          .filter(animation => Number.isFinite(animation.effect?.getComputedTiming().iterations)));
      const budget = cssMs(opening ? '--kz-nav-open' : '--kz-nav-close') + 600;
      cancelSettle = ctx.setTimeout(finish, still || !motion.length ? 64 : budget);

      if (motion.length) {
        Promise.allSettled(motion.map(animation => animation.finished)).then(finish);
      }
    };

    const watch = () => {
      if (id !== run) {
        return;
      }

      if (still || phone.matches || document.hidden) {
        settleOn();

        return;
      }

      /* The frame that applies the new state is a slow one: Hermes re-measures
         the chat when the page changes width (closing) and the nav re-renders.
         Motion that starts in that frame has run 50-80 ms before anything is
         painted, so the first visible frame was already well into the slide.
         Hold every part of the move at its start through that frame and let it
         go on the next one. */
      const parts = document.getAnimations().filter(animation => {
        const target = animation.effect?.target;

        /* Only the move itself: time-based and finite. Scroll-linked fades and
           looping spinners in the chat keep running untouched. */
        return !before?.has(animation) && animation.timeline === document.timeline &&
          Number.isFinite(animation.effect?.getComputedTiming().iterations) &&
          target instanceof Element && Boolean(target.closest(SURFACE) || target.closest(PAGE));
      });

      parts.forEach(animation => {
        try {
          animation.pause();
          animation.currentTime = 0;
        } catch {
          animation.play();
        }
      });

      /* The release must happen even if the window is hidden before the
         next frame; the timer covers that, whichever comes first wins. */
      let released = false;
      const release = () => {
        if (released) {
          return;
        }

        released = true;
        parts.forEach(animation => animation.play());

        if (id === run) {
          settleOn();
        }
      };
      requestAnimationFrame(release);
      ctx.setTimeout(release, 120);
    };

    /* Asking for the animations straight after the state change forces a full
       style pass inside the press handler (~30 ms), which held up the first
       frame. Ask once that frame's style is done instead. */
    if (still) {
      watch();
    } else {
      /* A hidden window runs no frames; the timer covers it. */
      let watched = false;
      const once = () => {
        if (!watched) {
          watched = true;
          watch();
        }
      };
      requestAnimationFrame(once);
      ctx.setTimeout(once, 100);
    }
  }

  const flip = options => go(isOpening() ? 'closed' : 'open', options);

  /* At phone width the app owns the overlay. Follow it when something other
     than this code opens or closes it, such as ⌘B. */
  function syncOverlay() {
    if (!live() || !phone.matches) {
      return;
    }

    if (document.querySelector(OVERLAY)) {
      overlaySeen = true;

      if (state === 'closed') {
        go('open', { instant: true });
      }
    } else if (overlaySeen) {
      overlaySeen = false;

      if (isOpening()) {
        go('closed', { instant: true, focus: false });
      }
    }
  }

  function closeNow() {
    run += 1;
    cancelSettle?.();
    cancelSettle = null;
    paintCaptions();
    setState('closed');
    root.removeAttribute('data-kz-nav-instant');
    clearSlide();
  }

  function activate() {
    if (active) {
      return;
    }

    active = true;
    root.setAttribute('data-kz-calm', '');
    paintCaptions();
    setState('closed');

    if (!mount()) {
      /* The plugin can load before the shell has rendered. */
      cancelRetry = ctx.setInterval(() => {
        if (mount()) {
          cancelRetry?.();
          cancelRetry = null;
        }
      }, 300);
    }
  }

  function deactivate() {
    if (!active) {
      return;
    }

    active = false;
    root.removeAttribute('data-kz-calm');
    search.remove();
    yielded = false;
    closeNow();
    cancelRetry?.();
    cancelRetry = null;
    root.removeAttribute('data-kz-nav');
    restoreCaptions();
    [scrim, rail, standIn].forEach(part => part.remove());
    wrapperWatch?.disconnect();
    toggleWatch?.disconnect();
    wrapper = null;
    treeNode = null;
    toggleEl = null;
  }

  const element = event => (event.target instanceof Element ? event.target : null);

  /* Motion starts on the press, not the release. */
  ctx.addEventListener(document, 'pointerdown', event => {
    if (live() && event.button === 0 && toggleButton()?.contains(element(event))) {
      flip({ touch: event.pointerType === 'touch' });
    }
  }, true);

  /* The press already acted. A click with no pointer behind it is Enter or Space. */
  ctx.addEventListener(document, 'click', event => {
    if (!live() || nativeClick || !toggleButton()?.contains(element(event))) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    if (event.detail === 0) {
      flip({ instant: true });
    }
  }, true);

  /* The nav opens and closes from the sidebar button alone. Picking a chat,
     pressing the page, Escape and typing all leave it where it is, and the page
     stays usable beside it. The one keyboard route is the app's own sidebar
     shortcut, which is the same command as the button. Only a modified key can
     be that shortcut, so plain typing (Enter to send included) never counts. */
  ctx.addEventListener(window, 'keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      lastKey = performance.now();
    }
  }, true);

  ctx.addEventListener(search, 'click', () => {
    const result = ctx.runAction?.('nav.commandPalette');
    if (result && !result.ok) console.warn(`[kaizen-theme] nav.commandPalette: ${result.error}`);
  });

  ctx.addEventListener(rail, 'pointerdown', event => {
    event.preventDefault();
    flip();
  });

  ctx.addEventListener(rail, 'click', event => {
    if (event.detail === 0) {
      flip({ instant: true });
    }
  });

  /* Some views swap the titlebar's buttons, so a new toggle needs watching. */
  ctx.addEventListener(window, 'hermes:titlebar-chrome-changed', () => {
    if (active) {
      watchToggle();
      placeSearch();
    }
  });

  ctx.addEventListener(window, 'resize', () => {
    if (active) {
      placeStandIn();
      placeSearch();
    }
  });

  ctx.addEventListener(phone, 'change', () => {
    if (!active) {
      return;
    }

    if (state !== 'closed') {
      closeNow();
      reveal('close');
    }

    if (yielded) {
      yielded = false;
      setState('closed');
    }

    syncLayout();
  });

  const follow = () => (classicKaizen(root) ? activate() : deactivate());
  const themeWatch = new MutationObserver(follow);
  themeWatch.observe(root, { attributes: true, attributeFilter: WATCHED });
  follow();

  ctx.onDispose(() => {
    themeWatch.disconnect();
    deactivate();
  });
}

/* Untitled chats (bot chats, fresh drafts) read "New session" in the restored
   header: mark that header so the calm CSS can hide it. Titled chats keep it. */
function markUntitledHeaders(ctx) {
  const root = document.documentElement;
  let frame = 0;
  let on = false;
  const mark = () => {
    frame = 0;
    for (const header of document.querySelectorAll('[data-chat-surface] > header')) {
      const untitled = header.textContent.trim() === 'New session';
      header.toggleAttribute('data-kz-untitled', untitled);
    }
  };
  const watch = new MutationObserver(() => {
    frame ||= requestAnimationFrame(mark);
  });
  const stop = () => {
    watch.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    for (const header of document.querySelectorAll('[data-kz-untitled]')) header.removeAttribute('data-kz-untitled');
  };
  const follow = () => {
    const want = classicKaizen(root);
    if (want === on) return;
    on = want;
    if (on) {
      watch.observe(document.body, { childList: true, subtree: true, characterData: true });
      mark();
    } else {
      stop();
    }
  };
  const shellWatch = new MutationObserver(follow);
  shellWatch.observe(root, { attributes: true, attributeFilter: WATCHED });
  follow();
  ctx.onDispose(() => {
    shellWatch.disconnect();
    stop();
  });
}

/* Card-style side menu in Hermes 1.0's redesigned shell (Portal).
 *
 * Portal has its own rail and its own collapse button, so this keeps Hermes's
 * state and only changes the motion. A press on the rail's collapse button runs
 * Hermes's own toggle inside a view transition: the rail is revealed behind
 * the workspace card while the card steps aside, and the reading column glides
 * by half the rail's change, as the classic card nav did. Other ways to toggle
 * (a shortcut, the palette) keep Hermes's own motion. Switched in Settings >
 * Appearance; on unless turned off. */
const CARD_NAV = 'cardNav';
const NAV_BADGE = '[data-slot="global-nav"] [data-slot="global-nav-badge"]';

function cardNavPref(ctx) {
  const listeners = new Set();
  let value = ctx.storage?.get?.(CARD_NAV, true) !== false;
  return {
    get: () => value,
    set(next) {
      value = Boolean(next);
      ctx.storage?.set?.(CARD_NAV, value);
      listeners.forEach(listener => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}

function CardNavSetting({ pref }) {
  const checked = useSyncExternalStore(pref.subscribe, pref.get);
  return jsx(ToggleRow, {
    checked,
    label: 'Card-style side menu',
    description: 'Opening the side menu slides the page aside, instead of Hermes\'s own collapse.',
    onChange: next => pref.set(next)
  });
}

function startPortalCardNav(ctx, pref) {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const corners = document.createElement('style');
  corners.id = 'kaizen-card-nav-corners';
  let passing = false;
  let running = null;

  const on = () => pref.get() && !reduced.matches && typeof document.startViewTransition === 'function' &&
    root.getAttribute('data-hermes-theme') === 'kaizen' && root.getAttribute('data-shell') === 'portal';

  /* Each top-level pane is its own snapshot. A pane that changes width keeps its
     content centred, so the reading column moves by half the change, and the
     snapshot's group is painted with the pane's own background, so the edges the
     narrower image leaves open show the pane's surface. Snapshots escape the
     card's rounded clip, so a pane corner that sits on a card corner is rounded
     here. Returns how many panes were named. */
  function clearNames() {
    document.querySelectorAll('[data-kz-vt]').forEach(group => {
      group.style.viewTransitionName = '';
      group.style.viewTransitionClass = '';
      group.removeAttribute('data-kz-vt');
    });
  }

  function label() {
    clearNames();
    const rules = [];
    const name = (element, id, radii) => {
      const surface = getComputedStyle(element);
      element.style.viewTransitionName = id;
      element.style.viewTransitionClass = 'kz-pane';
      element.setAttribute('data-kz-vt', '');
      rules.push(`::view-transition-group(${id}) { border-radius: ${radii}; background-color: ${surface.backgroundColor}; background-image: ${surface.backgroundImage}; }`);
    };
    const card = document.querySelector('[data-slot="layout-tree"]');
    if (card) {
      const box = card.getBoundingClientRect();
      const radius = getComputedStyle(card).borderTopLeftRadius;
      const near = (a, b) => Math.abs(a - b) < 3;
      [...card.querySelectorAll('[data-tree-group]')]
        .filter(group => group.offsetParent && !group.parentElement.closest('[data-tree-group]'))
        .forEach((group, index) => {
          const rect = group.getBoundingClientRect();
          const corner = (y, x) => (near(rect[y], box[y]) && near(rect[x], box[x]) ? radius : '0');
          name(group, `kz-pane-${index}`, `${corner('top', 'left')} ${corner('top', 'right')} ${corner('bottom', 'right')} ${corner('bottom', 'left')}`);
        });
    }
    /* A full page (Settings and the like) is a sheet over the panes, and its rounded card moves the same
       way. The card's border is hidden while it moves (theme.css), so it never shows inside the surface. */
    const sheet = document.querySelector('[data-overlay-surface] [data-glass-raised]');
    if (sheet?.getClientRects().length) {
      name(sheet, 'kz-pane-sheet', getComputedStyle(sheet).borderTopLeftRadius);
    }
    corners.textContent = rules.join('\n');
    if (!corners.isConnected) {
      document.head.append(corners);
    }
    return rules.length;
  }

  function unlabel() {
    clearNames();
    corners.remove();
    root.removeAttribute('data-kz-portal-nav');
  }

  ctx.addEventListener(document, 'click', event => {
    const badge = !passing && event.target instanceof Element ? event.target.closest(NAV_BADGE) : null;
    if (!badge || !on()) {
      return;
    }
    if (running) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    /* A page with nothing to slide keeps Hermes's own collapse. */
    if (!label()) {
      unlabel();
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();

    const before = root.getAttribute('data-global-nav-collapsed');
    root.setAttribute('data-kz-portal-nav', before === 'true' ? 'opening' : 'closing');

    /* Resolve once Hermes has committed the new rail state, so the new snapshot
       is the settled layout. The timer covers a toggle that changes nothing. */
    const update = () => new Promise(resolve => {
      let settled = false;
      let cancel = null;
      const watch = new MutationObserver(() => {
        if (root.getAttribute('data-global-nav-collapsed') !== before) done();
      });
      const done = () => {
        if (settled) return;
        settled = true;
        watch.disconnect();
        cancel?.();
        label();
        resolve();
      };
      watch.observe(root, { attributes: true, attributeFilter: ['data-global-nav-collapsed'] });
      cancel = ctx.setTimeout(done, 300);
      passing = true;
      try {
        badge.click();
      } finally {
        passing = false;
      }
    });

    running = document.startViewTransition(update);
    running.finished.finally(() => {
      running = null;
      unlabel();
    });
  }, true);

  ctx.onDispose(() => {
    running?.skipTransition();
    unlabel();
  });
}

export default {
  id: 'kaizen-theme',
  name: 'Kaizen Theme',
  register(ctx) {
    ctx.register({ id: 'kaizen', area: THEMES_AREA, data: kaizenTheme });
    const pref = cardNavPref(ctx);
    ctx.register({
      id: 'card-nav-setting',
      area: APPEARANCE_AREAS.extra,
      when: () => document.documentElement.getAttribute('data-hermes-theme') === 'kaizen' &&
        document.documentElement.getAttribute('data-shell') === 'portal',
      render: () => jsx(CardNavSetting, { pref })
    });
    startCardNav(ctx);
    startPortalCardNav(ctx, pref);
    markUntitledHeaders(ctx);
  }
};
