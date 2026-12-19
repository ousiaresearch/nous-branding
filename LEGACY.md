# Legacy `nous-branding` skill

The original `nous-branding` skill used Codex to make Nous-inspired images and a Python script to give them a printed finish. These notes are for people who already use that skill or need to reproduce its old workflow. For the current image workbench in Hermes Desktop and Webapp, start with [Ektypoma](README.md).

## How the old workflow worked

1. The skill chose a style lane and passed reference images to `codex exec` with `-i`.
2. It ran [`scripts/postprocess.py`](scripts/postprocess.py) in `imprint` mode for the print finish.

The legacy setup called for an authenticated Codex CLI with image-generation access, plus Python 3.11 or newer and Pillow. Users copied the repository into `~/.hermes/skills/creative/nous-branding`. It wasn't a Hermes Desktop plugin and didn't use your Hermes profile's image provider.

- [Legacy skill instructions](SKILL.md)
- [Reference catalog](references/reference-catalog.md)
- [Original README at the old revision](https://github.com/ousiaresearch/nous-branding/blob/43bb74920a42a6ab36c71570e2a974a550620a41/README.md), including the old style table and manual installation command

The old reference images are an archive, not an official Nous asset kit. The license for Ektypoma's plugin code doesn't grant rights to third-party marks or reference images.
