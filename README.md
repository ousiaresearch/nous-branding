# nous-branding

**Nous Research visual brand identity skill for Hermes Agent.**

Generates images matching the Nous Research aesthetic: underground technical-art imprint, xerox decay, risograph grain, constrained duotone palettes, and the `NOUS` mark printed into the artifact.

## Style Lanes

| Lane | Description |
|---|---|
| **Retro Media Interface Relic** | Recovered desktop/media-player UI artifacts |
| **Analog Newspaper Direct Response** | Classified ads, mail-order inserts, coupons |
| **Ornate Hermetic Print Artifact** | Alchemical broadsides, seals, Victorian engravings |
| **Cyanotype Surveillance City** | Blue monochrome urban evidence stills |
| **Network Diagram Primitive** | Civic infrastructure / agent society maps |
| **Veiled Classical Artifact** | Close-cropped museum fragment scans |
| **Planetary Broadcast Identity** | Satellite-era institutional communications |
| **Manufactured Multiples** | Repeated branded product arrays |
| **Motorsport Sponsor Field Research** | Rally sponsor-livery field photography |

## Generation Pipeline

Two-stage, Codex-only:

1. **Generation** — `codex exec` with lane-specific style references attached via `-i`
2. **Post-processing** — `scripts/postprocess.py --mode imprint` (14 analog-print effects)

## Installation

Copy to your Hermes skills directory:

```bash
cp -r nous-branding ~/.hermes/skills/creative/
```

Or install via `hermes skills install` (if published to a skills hub).

## Prerequisites

- [Codex CLI](https://github.com/openai/codex) installed and authenticated (`codex auth login`)
- Python 3.11+ with Pillow (`pip install pillow`)
- ChatGPT Plus subscription (required for Codex image generation)

## Usage

```
Use the nous-branding skill to generate a xerox poster style image
for a Nous Research v4.3 release announcement.
```

## Reference Images

All 30 reference images are co-located in `assets/references/`. No external path dependencies.

## License

MIT
