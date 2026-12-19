# Ektypoma for Hermes

Ektypoma is an image workbench for Hermes Desktop and Webapp. Pick a print-inspired style, write a brief, and generate with the image provider already set up in your Hermes profile. Choose **Glyph Imprint** when you want to render the result as D30, ASCII, or Braille in your browser without another model call.

[Hermes Marketplace](https://hermesagent.com/marketplace/ektypoma) · [Releases](https://github.com/ousiaresearch/nous-branding/releases) · [Legacy Codex skill](LEGACY.md)

![The Ektypoma workbench in Hermes Webapp, with the Cedar Signal brief and The Canopy Opens beside it](docs/assets/ektypoma-cedar-workbench.png)

*The Canopy Opens*, shown in Hermes Webapp using a replay of a saved provider image. [Media credits](https://github.com/ousiaresearch/nous-branding/blob/2ebc4156796ae867dd0ecb4e9151816a6d50755a/plugin/docs/MEDIA.md)

## Choose an image tool

- Use **Ektypoma** for a visual workbench in Hermes Desktop or Webapp, with print styles and glyph rendering.
- Use **[Hermes Theia](https://github.com/ousiaresearch/hermes-theia-codex-vision)** if you work in the terminal and want Codex CLI image analysis, reference-guided generation, or batch generation.

Theia is a separate skill. The [legacy Codex notes](LEGACY.md) in this repository describe the earlier `nous-branding` workflow.

## Install

Use Hermes 1.0.0 or newer, with image generation configured for the profile you want to use. Install **Ektypoma** from its [community listing in Hermes Marketplace](https://hermesagent.com/marketplace/ektypoma), or run:

```sh
hermes plugins install ektypoma
```

Enable it in **Plugins**, then open **Ektypoma** in the sidebar. Pick a style and an aspect ratio, enter a subject, and click **Generate image**. If the provider returns a different ratio, Ektypoma tells you rather than cropping the image or trying again. See the [installation guide](https://github.com/ousiaresearch/nous-branding/blob/2ebc4156796ae867dd0ecb4e9151816a6d50755a/plugin/docs/INSTALL.md) if it doesn't appear.

## Where your brief goes

Hermes sends the brief to the image provider for your selected profile. If managed Krea refuses before creating a job and fallback is enabled, Hermes can send the same brief to FAL. Generation can use credits even if the request times out. Ektypoma doesn't retry automatically. [See how managed Krea fallback works](https://github.com/ousiaresearch/nous-branding/blob/2ebc4156796ae867dd0ecb4e9151816a6d50755a/plugin/docs/INSTALL.md#managed-krea-fallback).

## Source and credit

The catalog installs [the pinned `plugin/` source](https://github.com/ousiaresearch/nous-branding/tree/2ebc4156796ae867dd0ecb4e9151816a6d50755a/plugin). The plugin code is [MIT-licensed](https://github.com/ousiaresearch/nous-branding/blob/2ebc4156796ae867dd0ecb4e9151816a6d50755a/plugin/LICENSE). Ektypoma is Ousia Research's independent take on Nous-inspired print styles, not an official Nous brand kit.

<p align="center">
  <a href="https://ousiaresearch.xyz">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/ousia-seal-masthead-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./docs/assets/ousia-seal-masthead-light.svg" />
      <img src="./docs/assets/ousia-seal-masthead-light.svg" alt="Ousia Research — orbital seal with masthead" width="240" />
    </picture>
  </a>
</p>
<p align="center">
  <sub>Built by <a href="https://ousiaresearch.xyz">Ousia Research</a> · What we study, we build.</sub>
</p>
