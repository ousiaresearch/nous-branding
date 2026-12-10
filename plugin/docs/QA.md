# Verification

**Baseline:** Hermes v1.0.0, release tree `2e0157dd930767521e3f9ed1a7f61a7b59a0576d`, Linux ARM64. The manifest and catalog draft use `>=1.0.0`; earlier versions are not asserted compatible. The SDK entry is `desktop/plugin.js` (SHA-256 `56029192545342a3f67cc2fed8162859bb0ab70fe3391131ad502b92b0fdf538`). The screenshot-producing entry is byte-identical.

| Check | Result |
|---|---|
| Catalog admission check | `hermes plugins validate ./plugin --install-deps --json`: passed. Security scan `safe`, Desktop SDK surface and no core override passed. Python capability probe is intentionally skipped because the package has no Python entry point. |
| Actual Webapp package loader | Disposable test home, real Desktop plugin API: reconciled `plugins/ektypoma/desktop` to the app's plugin root, emitted the matching package marker, and served byte-identical JavaScript. Docs/media were not copied to the renderer. No production install touched. |
| Routing disclosure | Verified on the real Webapp before any generation call. The notice names managed Krea and FAL, is visible above Generate, and is linked to the button's accessible description. Core fallback policy was audited from the Hermes source, not exercised against live providers. |
| JavaScript and recipes | `node --test tests/test_desktop.mjs`: 12/12. Exact native aspect check, unsafe URL refusal, single-request/error behavior, provider and profile routing, Cedar and glyph output. `python3 scripts/sync_desktop_lanes.py --check` passed. |
| Cedar Signal | In the isolated logged-out Webapp, replayed a saved 1536 × 1024 provider PNG and downloaded identical bytes. |
| Wrong-ratio handling | In the isolated Webapp, replayed a 1536 × 1024 PNG against Portrait 2:3; it was refused with the requested ratio and returned dimensions. No Save control for that result. Matching landscape, square and portrait cases were covered by the renderer test. |
| Glyph Imprint | Replayed the accepted original 1024 × 1536 portrait. Switching D30 → Braille made **zero additional generation requests**; verified Braille PNG, original PNG and the 97 × 76-cell UTF‑8 export. This is a visual glyph halftone, not a semantic Braille translation. |

The gallery and trailer show the actual Webapp renderer with stored provider results, not a live provider throughput test. Provider outputs originated from `openai-codex / gpt-image-2-medium` via Hermes. The fixtures replay the output contract; they cannot establish current provider support or billing. Native macOS/Windows Electron, a multi-user production install, and the future public catalog pin have not been verified.

## Re-run

From the parent of `plugin/`, run `hermes plugins validate ./plugin --install-deps`; from inside `plugin/`, run `python3 scripts/sync_desktop_lanes.py --check` and `node --test tests/test_desktop.mjs`. The installed CLI's `plugins doctor` tries Python registration and reports a missing `__init__.py` on this Desktop-only layout. The catalog validator explicitly supports `desktop/plugin.js`; use it and the renderer smoke, not a dummy Python module. After publishing, run the admission check again on the exact pinned tree with `--catalog-entry`.
