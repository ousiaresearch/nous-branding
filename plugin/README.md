# Ektypoma for Hermes

![Ektypoma — an image workbench by Ousia Research, alongside the Cedar Signal artwork The Canopy Opens](docs/media/marketplace-cover.jpg)

An opt-in image workbench for Hermes Desktop and Webapp. Pick an editorial direction, write a brief, and generate with the image provider already configured for the connected Hermes profile. This is Ousia Research’s independent interpretation of Nous-inspired visual styles, not an official brand kit, UI skin, or endorsement. It ships no official marks or reference library.

The name comes from [ἐκτύπωμα, a figure in relief](https://atlas.perseus.tufts.edu/dictionaries/entry/urn:cite2:scaife-viewer:dictionaries.v1:lsj-n33121).

## Quick start

1. Use Hermes **1.0.0 or newer** with image generation configured. The workbench needs a Desktop or Webapp build with connection-qualified profile routing and a gateway that supports `image.generate` on the selected profile. It does not need ComfyUI or a separate provider login.
2. In **Hermes Market → Plugins**, install and enable **Ektypoma** once the catalog entry is published. In the classic shell, use **Capabilities → Plugins**. Open **Ektypoma** in the sidebar.
3. Choose a style lane and **Landscape 3:2**, **Square 1:1**, or **Portrait 2:3**. Enter a subject and click **Generate image** once. Inspect the output, then save the image.

For a local preview before catalog publication, copy this package’s `desktop/plugin.js` to the appropriate Hermes data root as `desktop-plugins/ektypoma/plugin.js`. Use the native Desktop machine’s app data root for Electron (even with an SSH gateway), or the Webapp server’s root for browser use. Use the Plugins menu to reveal the folder or rescan, then enable the plugin. For a preview-to-catalog migration, back up and move the standalone copy out of the plugin directory before installing under the same ID. See [installation and troubleshooting](docs/INSTALL.md).

## Styles and output

The picker has **14 base lanes and four variants**. Examples range from an ethereal Cedar Signal forest and Prussian-blue surveillance prints to a hermetic engraving or motorsport zine. [Browse the lane guide](docs/STYLE-LANES.md).

| Output | What the workbench does |
|---|---|
| Standard image | Requests the ratio at generation time and checks the decoded pixels. A match saves the original provider bytes. A mismatch shows the requested ratio and returned dimensions; there is no crop, fit, or hidden retry. |
| Glyph Imprint | Uses one accepted clean source. The browser renders D30, ASCII, or Unicode Braille locally. **Render locally** switches modes without another model call and offers the local PNG, UTF‑8 glyph text, and provider original. This is visual glyph art, not a Braille transcription. |
| Cedar Signal | Defaults to *The Canopy Opens*: an upward view into silver-violet mist. The effect is in the composition, not an applied glyph overlay. A more specific brief can change the scene. |

The provider still controls what it generates. Some models ignore format requests; rejecting a mismatch does not guarantee a matching generation or reverse provider billing.

## Privacy and behavior

- An availability probe contacts the selected Hermes gateway. One explicit **Generate image** click sends the text brief, selected style recipe, aspect ratio, and byte-limit request to that gateway. Hermes selects the downstream provider. If managed Krea refuses the request before creating a job and fallback is enabled (the Hermes default), Hermes can send the same brief and recipe to FAL. Generation can use credits. Only enter information you are willing to share with the applicable providers. Ektypoma never retries or switches gateways or profiles; it does not change Hermes routing. [Disable Krea fallback on your gateway](docs/INSTALL.md#managed-krea-fallback) if needed.
- The plugin does not read credentials, chats, or arbitrary files. It has no shell commands, telemetry, external fetches, self-updater, daemon, new API keys, or Python dependencies. It previews gateway-inlined raster data; it does not fetch provider-supplied image URLs. If it cannot verify the exact profile route it disables generation.
- The browser makes the glyph imprint locally. Downloads happen only when requested. The Hermes gateway/provider may retain job data under their own settings and policies. A timeout is not a cancellation; check recent jobs before retrying.

## Screenshots

Recorded in an isolated Hermes Webapp with saved provider outputs. These show the renderer and export controls, not live provider latency or native desktop verification.

| Cedar Signal · native 3:2 | Glyph Imprint · Braille |
|---|---|
| ![Cedar Signal brief and the native 1536 by 1024 result in Hermes Webapp](docs/media/cedar-workbench.png) | ![Signal Keeper Braille mode with local export controls in Hermes Webapp](docs/media/braille-workbench.png) |

[See how a nonmatching ratio is rejected](docs/media/ratio-mismatch.png) · [Verification notes](docs/QA.md) · [Media credits](docs/MEDIA.md) · [Changelog](CHANGELOG.md)
