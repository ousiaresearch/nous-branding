# Install and troubleshoot

Requires Hermes 1.0.0 or newer and an image generation provider configured on the selected profile. This is a Desktop SDK plugin for the native app and Hermes Webapp, not a CLI tool or a plugin for the legacy dashboard. `>=1.0.0` is the baseline used for validation, not a claim about the first compatible version; a missing runtime route keeps generation disabled.

## Catalog install (after listing)

- **Desktop:** use Hermes Market → Plugins (or Capabilities → Plugins in the classic shell), install for this app, and enable the package. On a remote connection, do not confuse installing on the gateway host with installing the renderer in your native Desktop app.
- **Webapp:** install on the host serving Hermes Webapp; refresh the browser and enable the plugin in its Plugins surface. The server may need a rescan to copy out the desktop entry point. Enablement may differ between surfaces and browsers.
- **CLI installer for the local Hermes home:** `hermes plugins install ektypoma` after the catalog listing exists, then check the Plugin toggle in the app. This command installs the package; it does not turn image generation into a CLI tool.

## Manual preview

Use the app’s Plugins menu to locate the data root. With no existing copy at that location, place `desktop/plugin.js` at `desktop-plugins/ektypoma/plugin.js`. Linux, macOS and Windows use the same ESM file; there is no build or OS-specific installer. Rescan and enable it. Do not overwrite a different install. Earlier private previews called Nous Branding use a different ID; disable or back up that preview separately. No settings or downloads are migrated automatically. A standalone copy can shadow a managed package with the same ID: move only the standalone copy outside `desktop-plugins/` (keep a backup), then rescan and enable the managed copy.

## Managed Krea fallback

Ektypoma sends one request to Hermes per click. [Hermes can fall back from managed Krea to FAL](https://hermes-agent.nousresearch.com/docs/user-guide/features/tool-gateway) when Krea rejects a request before creating a job. The gateway operator can set `image_gen.krea.fallback_to_fal: false` on the profile serving generation to disable this specific fallback. The plugin does not change this setting or enforce a provider-only route. If you require a single provider, verify the gateway's routing before sending a brief.

## If generation is unavailable

| What you see | What to check |
|---|---|
| Plugin not in the sidebar | Confirm it inventories under Plugins and is enabled on this renderer. Check the correct machine’s data root. |
| Profile routing unavailable | Use current matching Desktop/Webapp and gateway builds; switch to the intended profile and use **Check again**. The plugin will not route to a different profile. |
| No image provider | Configure Hermes image generation for the selected profile, then **Check again**. The workbench has no provider credentials of its own. |
| Wrong aspect ratio | Note the requested ratio and returned dimensions. Choose a supported model or format in Hermes; the workbench will not fabricate a match. |
| Timeout | Inspect the gateway/provider’s recent jobs before retrying. The original request could complete and be billed. |
| Save did not appear | Look for the browser download action. On a mismatched source there is intentionally no download. A glyph rendering failure can still expose the accepted original. |

Disable in Plugins to hide the workbench. For managed packages, use the app’s Uninstall action or `hermes plugins uninstall ektypoma`; remove a manual file only from the corresponding local Desktop plugin directory. Downloads and provider history are separate.
