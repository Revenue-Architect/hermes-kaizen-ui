"""Runs without Hermes: honest manifest, reproducible theme, native navigation."""
import importlib.util
import subprocess
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
BUNDLE = ROOT / "desktop" / "plugin.js"


class FakeCtx:
    def __getattr__(self, name):
        raise AssertionError(f"the theme's agent half must not call ctx.{name}")


def test_register_adds_nothing_and_manifest_agrees():
    spec = importlib.util.spec_from_file_location("kaizen_theme_plugin", ROOT / "__init__.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    module.register(FakeCtx())
    manifest = yaml.safe_load((ROOT / "plugin.yaml").read_text(encoding="utf-8"))
    assert manifest["name"] == "kaizen-theme"
    assert manifest["provides_tools"] == [] and manifest["provides_hooks"] == []


def test_bundle_is_current():
    before = BUNDLE.read_bytes()
    subprocess.run(["node", "build.mjs"], cwd=ROOT, check=True, capture_output=True)
    assert BUNDLE.read_bytes() == before, "run node build.mjs and commit desktop/plugin.js"


def test_bundle_carries_calm_theme_card_slide_and_native_search():
    text = BUNDLE.read_text(encoding="utf-8")
    for piece in ("id: 'kaizen-theme'", "data-kz-calm", "startCardNav", "data-kz-nav", "data-kz-nav-instant",
                  "nav.commandPalette", "setTitleBarTheme", "data-narrow-overlay", "Kaizen Hanken"):
        assert piece in text, piece


def test_slide_opens_from_the_sidebar_button_only():
    source = (ROOT / "src" / "plugin.mjs").read_text(encoding="utf-8")
    controller = source[source.index("function startCardNav(ctx)"):]
    # Animated open: a pointer press on the top-left toggle (or its stand-in).
    assert "toggleButton()?.contains(element(event))) {\n      flip({ touch:" in controller
    # Keyboard paths (Enter/Space, Cmd/Ctrl+B) move the nav instantly, never animated.
    assert "if (event.detail === 0) {\n      flip({ instant: true });" in controller
    assert "flip({ instant: true });\n    }, 0);" in controller
    # No hover or timer opener exists.
    for forbidden in ("pointerenter", "mouseenter", "mouseover", "localStorage"):
        assert forbidden not in controller
    # Only the button closes it: no Escape, scrim, pick or route closer, and the
    # page is never made inert while the nav is open.
    for closer in ("event.key !== 'Escape'", "addEventListener(scrim", "OPEN_LAYER", "NOT_A_PICK"):
        assert closer not in controller, closer
    css = (ROOT / "src" / "theme.css").read_text(encoding="utf-8")
    assert "interactivity: inert" not in css
    # Plain typing (Enter to send) can never pass for the sidebar shortcut.
    assert "if (event.ctrlKey || event.metaKey || event.altKey) {\n      lastKey = performance.now();" in controller
    # A click open leaves focus where it was; only keyboard opens move it into the nav.
    assert "if (keyboard) {" in controller and "if (id === run && isOpening())" in controller
    # One desktop inset moves the workspace. Search uses the workspace center.
    assert "margin-left: var(--kz-nav-page-x)" in css
    # The card slides by transform + clip on the lone chat; the width changes once, never per frame.
    assert "transition-property: margin-left" not in css
    assert "@keyframes kz-calm-page-open" in css and "@keyframes kz-calm-page-close" in css
    assert ':root[data-kz-calm][data-kz-nav="opening"] [data-kz-slide]' in css
    assert "function markSlide()" in controller and "clearSlide();" in controller
    assert "getAnimations({ subtree: true })" in controller
    assert "kz-nav-frame" not in css and "--kz-page-gutter" not in controller
    assert 'anchor(--kz-search-column center, 50%)' in css
    assert "search.hidden = available < width" in controller
    assert "ctx.onDispose" in controller


def test_colors_and_finish_match_both_modes():
    source = (ROOT / "src" / "plugin.mjs").read_text(encoding="utf-8")
    css = (ROOT / "src" / "theme.css").read_text(encoding="utf-8")
    for color in ("#ffffff", "#1b1d1b", "#101111", "#efefec", "#2a2d28"):
        assert color in source
    assert "--kz-rail-active-bg: #282b27" in css
    assert "--kz-rail-active-bg: #cc3027" not in css
    assert "--conversation-text-base-size: .9375rem" in css
    assert "--chat-text-scale" not in source  # The core continues to own user scaling.
    # The stage is the dark Woday frame in both modes; no inverse light rail.
    assert "--kz-nav-stage: #101111" in css and "--kz-nav-stage: #fafafa" not in css
    assert "--kz-rail-bg: #fafafa" not in css
    assert "--kz-titlebar-height: 46px" in css
    assert "padding: var(--kz-titlebar-height) 14px 14px 0" in css



def test_classic_rules_stand_down_in_the_redesigned_shell():
    css = (ROOT / "src" / "theme.css").read_text(encoding="utf-8")
    js = (ROOT / "src" / "plugin.mjs").read_text(encoding="utf-8")
    classic = ':root[data-hermes-theme="kaizen"]:where(:not([data-shell="portal"]))'
    for line in css.splitlines():
        if ':root[data-hermes-theme="kaizen"]' in line and not any(k in line.lower() for k in ("a2ui", "openui")):
            assert classic in line, line
    # The card nav and header marker follow both the theme and a live shell switch.
    assert "attributeFilter: WATCHED" in js and "'data-shell'" in js
    assert js.count("classicKaizen(root)") >= 2
    # Hermes 1.0 wraps the tree in layout-cover > layout-tree, in classic too.
    assert '[data-slot="layout-tree"]) > [data-tree-split]' in js
    assert "[data-contrib-shell] > div > [data-tree-split]" not in css


def test_redesigned_shell_speaks_through_portal_tokens():
    css = (ROOT / "src" / "theme.css").read_text(encoding="utf-8")
    portal = css[css.index('Hermes 1.0 redesigned shell'):]
    for token in ("--portal-skin-window: #101111", "--portal-font-body", "--portal-raw-accent: #ce4436",
                  "--portal-nav-ink:", "--portal-rail-ink:", "--portal-surface-stage-veil-conversation"):
        assert token in portal, token
    # A picked accent wins over Kaizen red.
    assert ":not([data-portal-accent])" in portal
