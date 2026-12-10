import * as sdk from '@hermes/plugin-sdk';
import { useEffect, useId, useRef, useState } from 'react';
import { jsx, jsxs } from 'react/jsx-runtime';

const id = 'ektypoma';
const name = 'Ektypoma';
const route = `/${id}`;
const formats = { landscape: [3, 2], square: [1, 1], portrait: [2, 3] };
const formatLabel = (id, [w, h] = formats[id]) => `${id[0].toUpperCase()}${id.slice(1)} · ${w}:${h}`;
const small = 'font-mono text-xs uppercase tracking-widest text-[var(--ui-text-secondary)]';
const control = 'w-full rounded border border-[var(--ui-stroke-secondary)] bg-transparent px-3 py-2 text-sm';
const inputStyle = { border: '1px solid var(--ui-stroke-secondary, var(--border))', color: 'inherit', width: '100%', padding: '0.6rem', background: 'transparent', font: 'inherit' };
const sectionStyle = { border: '1px solid var(--ui-stroke-secondary, var(--border))', padding: '1rem', minWidth: 0 };
const ink = { color: 'var(--ui-text-secondary, var(--muted-foreground))' };
const field = { display: 'grid', gap: '0.35rem', marginBottom: '1rem' };
const printSize = { fontFamily: 'var(--font-mono, monospace)', fontSize: '.76rem', letterSpacing: '.08em', textTransform: 'uppercase' };

// BEGIN GENERATED LANES — python scripts/sync_desktop_lanes.py
export const lanes = [
  {
    "id": "retro-media",
    "name": "Retro Media Interface Relic",
    "direction": "Recovered desktop or media-player artifact. Make window chrome, a waveform or timeline, playback controls and small utility labels part of the composition. Pale cyan paper and xerox-black ink; scanlines, toner dropout and offset edges should affect the subject itself."
  },
  {
    "id": "newspaper",
    "name": "Analog Newspaper Direct Response",
    "direction": "Recovered newspaper advertisement or mail-order insert. Use a single bold serif headline, narrow columns, heavy rules, a rough half-toned cutout and a clipped coupon or version badge. Black ink on cream newsprint with a restrained registration accent; visible fold and ink spread. Keep subordinate copy sparse or use typographic rules."
  },
  {
    "id": "hermetic",
    "name": "Ornate Hermetic Print Artifact",
    "direction": "Archival broadside or alchemical engraving: ornamental border, central medallion, small-cap labels, accession marks and a single seal accent. Use foxed parchment, nearly black ink, a restrained red or cobalt plate, etched linework and uneven letterpress pressure."
  },
  {
    "id": "cyanotype",
    "name": "Cyanotype Surveillance City",
    "direction": "Blue monochrome evidence still of an urban anomaly. Make the frame, date-stamp zone and off-center crop feel like an archived field photograph. Deep navy and pale cyan with at most a rust registration accent, fog, cyanotype fibers and photocopied shadow breakup."
  },
  {
    "id": "network",
    "name": "Network Diagram Primitive",
    "direction": "Primitive civic or agent-society map on distressed paper. Draw a connected lattice of sparse geometric glyphs, fine rules, a low-key key and small annotations. Black and electric blue only, with xerox grain and irregular line density. Treat the image as a visual metaphor, not a factual diagram."
  },
  {
    "id": "classical",
    "name": "Veiled Classical Artifact",
    "direction": "A close-cropped, original museum fragment or shrouded statue, with a narrow accession strip and uneven scan border. Use damaged blue-green archival ink, cream paper, crushed shadows, stipple and light scanner scratches. Make the material and crop carry the scene instead of a glossy render."
  },
  {
    "id": "planetary",
    "name": "Planetary Broadcast Identity",
    "direction": "Satellite-era institutional broadcast sheet. A cropped planet disk, a dominant condensed heading or empty headline field and small mission labels anchor a strict grid. Use navy and pale cyan or icy paper, prominent halftone, signal loss and slight registration drift. Keep planetary details graphically simple."
  },
  {
    "id": "multiples",
    "name": "Manufactured Multiples",
    "direction": "Repeating original manufactured objects in a strict grid, like a scanned stock sheet or packaging system. Cobalt ink on acid-yellow stock, hard thresholds, halftone, stencil labels and small print-position variation. Give each object mass without glossy highlights."
  },
  {
    "id": "motorsport",
    "name": "Motorsport Sponsor Field Research",
    "direction": "Credible rally-field photograph with one principal vehicle, practical number plates and restrained fictional sponsor typography. Treat it as a field report scanned into a technical zine: tightly cropped, rough halftone, warm stone and black ink plus one signal color. No real sponsor logos."
  },
  {
    "id": "cyber-manga",
    "name": "Analog Cyber-Manga · Acid Signal",
    "direction": "Original manga character in bold Xerox-black ink on acid-green stock with a thin violet registration offset. Use heavy foreground shapes, readable inked facial planes, and one oversized utilitarian accessory. Square zine-card hierarchy, clipped frame, dry toner; no glossy digital coloring or existing mascot."
  },
  {
    "id": "operators-manual",
    "name": "Operator’s Manual",
    "direction": "Numbered technical-publication cover. Center one mechanically coherent exploded illustration in a generous field; keep its aligned leaders and numbered callouts legible. Condensed title, folio number, clean grid, black letterpress on warm stock plus a single vermilion index stripe. No ad copy or ornamental border."
  },
  {
    "id": "stipple-specimen",
    "name": "Stipple Specimen",
    "direction": "Minimal fine-art specimen on ivory unsized paper. One isolated abstract form dissolves into tiny discrete navy ink dots, with density doing all the shading. Most of the sheet stays untouched. No frame, no typography unless requested, no continuous tonal gradient or secondary objects."
  },
  {
    "id": "cedar-signal",
    "name": "Cedar Signal",
    "direction": "Pacific Northwest nocturne as an ethereal print, not a naturalistic landscape photo. By default, look straight up from a dark hollow: two near-black, old-growth cedar trunks cut in from opposite edges and branch silhouettes layer around one soft, irregular, off-center aperture in the canopy. Silver-violet mist bends the light into a pale lens; backlit rain and branch tips subtly curve toward it. Keep the opening veiled, not a visible object; let shadow and occlusion establish depth. Use indigo-black and silver-violet, with warm paper peeking through softly worn edges and fine photogravure grain breaking up the light itself. Honor a different viewpoint or anomaly when explicitly requested, without stacking effects. No cabin by default, hard-edged portal, neon, lettering, or applied glyph texture."
  },
  {
    "id": "glyph-imprint",
    "name": "Glyph Imprint",
    "finish": "glyph",
    "direction": "Create only the clean source for conversion: high-contrast black-and-white portrait or object with a single readable silhouette, organized shadow masses, a few sharply lit details and a simple light background. No letters or glyphs, halftone, borders or type texture; a local renderer writes the image in actual characters afterward."
  },
  {
    "id": "portal-minimal",
    "name": "Portal Minimal",
    "variantOf": "cyber-manga",
    "direction": "Sparse cyber-manga editorial print: one tiny ink-black character silhouette at the edge of an open vertical rectangle, occupying under a quarter of an otherwise empty fog-teal field. Use flat shapes, restrained gray-green scan haze and the precise geometry of printed margins. No acid colors, dense portrait, or existing mascot."
  },
  {
    "id": "manga-op-art",
    "name": "Manga Op-Art",
    "variantOf": "cyber-manga",
    "direction": "Monochrome op-art manga poster. A moving original character cuts across warped repeating black and white stripes, with lines bending around the silhouette and exaggerated perspective doing the motion. Sharp optical rhythm, one graphic silhouette, no gradient, neon, or existing mascot."
  },
  {
    "id": "broadcast-glitch",
    "name": "Broadcast Glitch Summons",
    "variantOf": "retro-media",
    "direction": "An interrupted late-night community transmission title card, not an application interface. A shadowed figure or empty set, damaged VHS sync in narrow horizontal tears, cool gray ink on near-black, one warm station indicator and a single legible event line if supplied. Avoid collage, application chrome, generic RGB glitch and real broadcaster logos."
  },
  {
    "id": "office-hours",
    "name": "Office-Hours Heraldry",
    "variantOf": "hermetic",
    "direction": "Square institutional event card: a single invented heraldic figure in coarse navy-and-ivory bitmap halftone, assertive silhouette, hard square crop and a narrow caption band. No ornate frame, parchment, gilding or official crest. Keep copy to the event title if specified."
  }
];
// END GENERATED LANES

const timeoutPattern = /timeout|timed[ -]out|deadline exceeded|did not complete within|abort/i;

// Compare decoded pixels, not provider metadata, CSS, or a re-encoded export.
export function matchesNativeRatio(width, height, aspectRatio) {
  if (!Object.hasOwn(formats, aspectRatio) || ![width, height].every(n => Number.isSafeInteger(n) && n > 0)) return false;
  const [rw, rh] = formats[aspectRatio];
  return width % rw === 0 && height % rh === 0 && width / rw === height / rh;
}

const glyphModes = { d30: 'D30', ascii: 'ASCII', braille: 'Braille' };
// D30 character order from Ousia Research's Risomorphism-1911 (a674eaa5).
// Only the ramp is shared; the browser sampling and drawing below are separate.
const densityRamps = { ascii: ' .:-=+*#%@', d30: ' .,\'`^",:;Il!i><~+_-?][}{1)|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$' };
const brailleBits = [[0, 3], [1, 4], [2, 5], [6, 7]];

export function encodeGlyphs(light, width, height, mode) {
  const braille = mode === 'braille';
  if (!Object.hasOwn(glyphModes, mode) || ![width, height].every(n => Number.isSafeInteger(n) && n > 0 && n <= 520) ||
      light.length !== width * height || (braille && (width % 2 || height % 4))) throw new Error('Invalid glyph grid');
  if (!braille) {
    const ramp = densityRamps[mode];
    return Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => {
      const l = Math.max(0, Math.min(255, light[y * width + x]));
      return ramp[Math.round((1 - l / 255) * (ramp.length - 1))];
    }).join(''));
  }
  const thresholds = [32, 160, 224, 96, 80, 208, 272, 144].map(n => Math.min(n, 250));
  return Array.from({ length: height / 4 }, (_, y) => Array.from({ length: width / 2 }, (_, x) => {
    let mask = 0;
    for (let dy = 0; dy < 4; dy++) for (let dx = 0; dx < 2; dx++) {
      if (light[(4 * y + dy) * width + 2 * x + dx] < thresholds[2 * dy + dx]) mask |= 1 << brailleBits[dy][dx];
    }
    return String.fromCharCode(0x2800 + mask);
  }).join(''));
}

export async function renderGlyphPrint(image, aspectRatio, mode) {
  const [rw, rh] = formats[aspectRatio];
  const width = 512 * rw, height = 512 * rh, cellW = 10, cellH = 19;
  const fit = Math.min(width * .95 / image.naturalWidth, height * .95 / image.naturalHeight);
  const cols = Math.max(1, Math.floor(image.naturalWidth * fit / cellW));
  const rows = Math.max(1, Math.floor(image.naturalHeight * fit / cellH));
  const sample = document.createElement('canvas');
  sample.width = cols * (mode === 'braille' ? 2 : 1);
  sample.height = rows * (mode === 'braille' ? 4 : 1);
  const raster = sample.getContext('2d', { willReadFrequently: true });
  if (!raster) throw new Error('Could not sample the source');
  raster.fillStyle = '#fff';
  raster.fillRect(0, 0, sample.width, sample.height);
  raster.imageSmoothingQuality = 'high';
  raster.drawImage(image, 0, 0, sample.width, sample.height);
  const { data } = raster.getImageData(0, 0, sample.width, sample.height);
  const luminance = Uint8Array.from({ length: sample.width * sample.height }, (_, i) => {
    const j = 4 * i;
    return Math.round(data[j] * .2126 + data[j + 1] * .7152 + data[j + 2] * .0722);
  });
  const lines = encodeGlyphs(luminance, sample.width, sample.height, mode);
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not draw the glyph print');
  ctx.fillStyle = '#f5eed9';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#18261f';
  ctx.font = '16px monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  const x0 = Math.round((width - cols * cellW) / 2);
  const y0 = Math.round((height - rows * cellH) / 2);
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
    const glyph = lines[row][col];
    const x = x0 + col * cellW, y = y0 + row * cellH;
    if (mode !== 'braille') {
      if (glyph !== ' ') ctx.fillText(glyph, x + cellW / 2, y + cellH / 2, cellW);
    } else {
      // Draw exact Unicode dot positions even on systems without a Braille font.
      const mask = glyph.charCodeAt(0) - 0x2800;
      for (let dy = 0; dy < 4; dy++) for (let dx = 0; dx < 2; dx++) if (mask & (1 << brailleBits[dy][dx])) {
        ctx.beginPath(); ctx.arc(x + 2.5 + 5 * dx, y + 2.6 + dy * 4.5, 1.65, 0, 2 * Math.PI); ctx.fill();
      }
    }
  }
  const blob = await new Promise((resolve, reject) => canvas.toBlob(png => png ? resolve(png) : reject(new Error('Could not encode glyph PNG')), 'image/png'));
  return { blob, text: lines.join('\n') + '\n', width, height, cols, rows };
}

export async function generateImage(host, lane, subject, aspectRatio, glyphMode = 'd30') {
  const trimmed = subject.trim();
  if (!trimmed || trimmed.length > 2000) throw new Error('Enter a subject under 2,001 characters.');
  const preset = lanes.find(x => x.id === lane);
  if (!preset || !Object.hasOwn(formats, aspectRatio)) throw new Error('Choose a valid lane and format.');
  const glyph = preset.finish === 'glyph';
  if (glyph && !Object.hasOwn(glyphModes, glyphMode)) throw new Error('Choose a valid glyph mode.');
  const prompt = [
    `Create one original image. Subject and requested copy: ${JSON.stringify(trimmed)}.`,
    `Visual direction — ${preset.name}: ${preset.direction}`,
    `Native frame: ${formatLabel(aspectRatio)} (width:height). Compose the entire image directly for this canvas; this ratio takes precedence over any lane or subject framing cues. Do not simulate it with letterboxing, pillarboxing, or an image of a different ratio inside the canvas.`,
    'Follow the lane’s own materials and composition rules. Use no extra text unless requested and compatible with this lane. Do not copy a reference scene, reproduce an official logo or imply sponsorship.',
  ].join('\n');
  const result = await host.request('image.generate', { prompt, aspect_ratio: aspectRatio, max_bytes: 12_000_000 }, 360_000);
  if (result?.available === false) throw new Error('Image generation is not configured on this Hermes gateway.');
  if (!result?.success) {
    if (typeof result?.error === 'string' && timeoutPattern.test(result.error)) throw new Error('Image provider timeout');
    throw new Error('The configured Hermes image provider did not return an image.');
  }
  // The gateway is responsible for resolving provider outputs. Never make a new
  // Desktop-side request to a provider-controlled URL the gateway couldn't inline.
  const image = result.image_data;
  if (typeof image !== 'string' || image.length > 16_000_128 ||
      !/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(image)) {
    throw new Error('Hermes generated the image but could not return a safe preview. Check the gateway’s generated images before retrying.');
  }
  return { image, aspectRatio, ...(glyph ? { glyphMode } : {}) };
}

export function sourceKey(host, epoch) {
  const { connectionId, profile, gateway } = host.state;
  return JSON.stringify([connectionId.get(), profile.get(), gateway.get(), epoch]);
}

export async function resolveImageRoute(host, readSource, expectedSource) {
  if (readSource() !== expectedSource) throw new Error('Hermes source changed');
  const [connectionId, profile, gateway] = JSON.parse(expectedSource);
  if (!connectionId || !profile || gateway !== 'open') throw new Error('No open Hermes route');
  const candidates = await host.profileRoutes();
  if (readSource() !== expectedSource) throw new Error('Hermes source changed');
  const matches = candidates.filter(x => x.connectionId === connectionId && x.profile === profile);
  if (matches.length !== 1 || !matches[0].targetProfile) throw new Error('No exact Hermes profile route');
  return matches[0];
}

const readSource = () => sourceKey(sdk.host, sdk.gatewayActivationEpoch?.() ?? 0);
const routeKey = route => JSON.stringify([route.connectionId, route.profile, route.targetProfile, route.mode]);

function Workbench({ source }) {
  const [lane, setLane] = useState(lanes[0].id);
  const [format, setFormat] = useState('landscape');
  const [glyphMode, setGlyphMode] = useState('d30');
  const [subject, setSubject] = useState('');
  const [result, setResult] = useState(null);
  const [availability, setAvailability] = useState('checking');
  const verifiedRoute = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const submitting = useRef(false);
  const revision = useRef(0);
  const selected = lanes.find(x => x.id === lane);

  useEffect(() => {
    let mounted = true;
    verifiedRoute.current = null;
    setAvailability('checking');
    resolveImageRoute(sdk.host, readSource, source).then(async route => {
      if (!mounted || readSource() !== source) return;
      const response = await sdk.host.requestProfile(route, 'image.generate', { probe: true });
      if (!mounted || readSource() !== source) return;
      verifiedRoute.current = response?.available ? routeKey(route) : null;
      setAvailability(verifiedRoute.current ? 'ready' : 'unconfigured');
    }).catch(() => {
      if (mounted && readSource() === source) setAvailability('unreachable');
    });
    return () => { mounted = false; };
  }, [reload, source]);

  async function submit(event) {
    event.preventDefault();
    if (submitting.current || availability !== 'ready' || readSource() !== source || !selected || !subject.trim()) return;
    submitting.current = true;
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const route = await resolveImageRoute(sdk.host, readSource, source);
      if (readSource() !== source) return;
      if (routeKey(route) !== verifiedRoute.current) {
        setAvailability('checking');
        setReload(n => n + 1);
        return;
      }
      const image = await generateImage({ request: (method, params, timeout) => {
        if (readSource() !== source) throw new Error('Hermes source changed');
        return sdk.host.requestProfile(route, method, params, timeout, { spawnPriority: 'foreground' });
      } }, lane, subject, format, glyphMode);
      if (readSource() !== source) return;
      setResult({ ...image, laneName: selected.name, alt: subject.trim(), revision: ++revision.current });
    } catch (err) {
      if (readSource() !== source) return;
      const message = err instanceof Error ? err.message : '';
      setError(timeoutPattern.test(message)
        ? 'No response yet. Hermes may still be generating; wait before retrying to avoid another charge.'
        : /not configured|could not return a safe preview/i.test(message) ? message
          : 'No image was returned. Check the configured provider and its recent jobs before trying again. Retrying may use credits.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  const providerNoticeId = useId();
  const Button = sdk.Button ?? 'button';
  return jsxs('main', { className: 'h-full overflow-auto', style: { height: '100%', overflow: 'auto', padding: 'clamp(1rem, 3vw, 2.25rem)' }, children: [
    jsxs('header', { style: { borderBottom: '1px solid var(--ui-stroke-secondary, var(--border))', paddingBottom: '1rem', marginBottom: '1rem' }, children: [
      jsx('div', { className: small, style: { ...ink, ...printSize }, children: 'Ousia Research / Image workbench' }),
      jsx('h1', { style: { fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 650, margin: '.35rem 0' }, children: name }),
      jsx('p', { style: ink, children: 'Original print studies using the connected Hermes image provider.' }),
    ] }),
    jsxs('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))', alignItems: 'start', gap: '1rem' }, children: [
      jsxs('form', { onSubmit: submit, style: sectionStyle, children: [
        jsx('h2', { style: { ...printSize, marginBottom: '1rem' }, children: '01 / Brief' }),
        jsxs('label', { style: field, children: ['Style lane', jsx('select', {
          className: control, style: inputStyle, value: lane, disabled: busy,
          onChange: e => setLane(e.target.value), children: [
            jsx('optgroup', { label: 'Style lanes', children: lanes.filter(x => !x.variantOf).map(x => jsx('option', { value: x.id, children: x.name }, x.id)) }, 'lanes'),
            jsx('optgroup', { label: 'Variants', children: lanes.filter(x => x.variantOf).map(x => jsx('option', { value: x.id, children: x.name }, x.id)) }, 'variants'),
          ],
        })] }),
        selected && jsx('p', { style: { ...ink, marginBottom: '1rem', fontSize: '.86rem' }, children: selected.direction }),
        jsxs('label', { style: field, children: ['Subject', jsx('textarea', {
          className: control, style: { ...inputStyle, resize: 'vertical' }, value: subject,
          onChange: e => setSubject(e.target.value), rows: 4, maxLength: 2000, required: true,
          placeholder: 'Example: a portable observatory recovered from a polar expedition',
        })] }),
        jsxs('label', { style: field, children: ['Output format', jsx('select', {
          className: control, style: inputStyle, value: format, disabled: busy, 'aria-describedby': 'nous-native-ratio', onChange: e => setFormat(e.target.value),
          children: Object.entries(formats).map(([id, ratio]) => jsx('option', { value: id, children: formatLabel(id, ratio) }, id)),
        })] }),
        jsx('p', { id: 'nous-native-ratio', style: { ...ink, fontSize: '.8rem', margin: '-.55rem 0 1rem' }, children: 'The provider must generate at this exact ratio. No fitting or cropping.' }),
        selected?.finish === 'glyph' && jsxs('label', { style: field, children: ['Glyph mode', jsx('select', {
          className: control, style: inputStyle, value: glyphMode, disabled: busy, onChange: e => setGlyphMode(e.target.value),
          children: Object.entries(glyphModes).map(([id, label]) => jsx('option', { value: id, children: label }, id)),
        })] }),
        jsx('p', { id: providerNoticeId, style: { ...ink, fontSize: '.8rem', margin: '0 0 .65rem' }, children:
          'One request to Hermes per click. Hermes can send the same brief to FAL if managed Krea refuses it. May use credits.' }),
        jsx(Button, { type: 'submit', 'aria-describedby': providerNoticeId, disabled: busy || availability !== 'ready' || !selected || !subject.trim(), children: busy ? 'Generating…' : 'Generate image' }),
        availability !== 'ready' && jsx('p', { role: 'status', style: { ...ink, marginTop: '.65rem' }, children: {
          checking: 'Checking the connected Hermes image provider…',
          unconfigured: 'Image generation is not configured on this gateway. Enable it in Hermes first.',
          unreachable: 'Could not verify image generation for this profile. Check its connection and gateway version; some shared gateways do not support profile-scoped generation.',
        }[availability] }),
        ['unconfigured', 'unreachable'].includes(availability) && jsx(Button, { type: 'button', onClick: () => setReload(n => n + 1), children: 'Check again' }),

        error && jsx('p', { role: 'alert', style: { marginTop: '.8rem' }, children: error }),
      ] }),
      jsxs('section', { style: sectionStyle, 'aria-label': 'Image output', 'aria-busy': busy, children: [
        jsx('h2', { style: { ...printSize, marginBottom: '1rem' }, children: '02 / Output' }),
        result ? jsx(ImageResult, { result }, result.revision)
          : jsx('p', { role: 'status', style: ink, children: busy ? 'The image provider is working on your brief…' : 'Your generated image will appear here.' }),
      ] }),
    ] }),
  ] });
}

function ImageResult({ result }) {
  const [preview, setPreview] = useState(null);
  const [failed, setFailed] = useState(false);
  const [mode, setMode] = useState(result.glyphMode);
  useEffect(() => {
    let active = true;
    let url, textUrl;
    const decoded = new Image();
    decoded.src = result.image;
    void decoded.decode().then(async () => {
      if (!active) return;
      const width = decoded.naturalWidth, height = decoded.naturalHeight;
      if (!matchesNativeRatio(width, height, result.aspectRatio)) {
        setPreview({ width, height, mismatch: true, mode });
        return;
      }
      if (mode) {
        try {
          const print = await renderGlyphPrint(decoded, result.aspectRatio, mode);
          if (!active) return;
          url = URL.createObjectURL(print.blob);
          textUrl = URL.createObjectURL(new Blob([print.text], { type: 'text/plain;charset=utf-8' }));
          setPreview({ width: print.width, height: print.height, cols: print.cols, rows: print.rows, url, textUrl, mode, originalSize: `${width} × ${height}` });
        } catch {
          if (active) setPreview({ width, height, glyphFailed: true, mode });
        }
        return;
      }
      setPreview({ width, height });
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; if (url) URL.revokeObjectURL(url); if (textUrl) URL.revokeObjectURL(textUrl); };
  }, [result, mode]);
  const ext = result.image.split(/[\/;]/)[1].replace('jpeg', 'jpg');
  const current = preview?.mode === mode ? preview : null;
  if (current?.mismatch) return jsx('p', { role: 'alert', children:
    `The provider returned the wrong aspect ratio. Requested ${formatLabel(result.aspectRatio)}; received ${current.width} × ${current.height} pixels. No image was accepted or resized. Another request may use credits.` });
  const saveName = `${id}-${result.aspectRatio}${mode ? '-' + mode : ''}.${current?.url ? 'png' : ext}`;
  return jsxs('figure', { style: { margin: 0 }, children: [
    failed ? jsx('p', { role: 'status', children: 'The returned image could not be decoded. Check the gateway’s generated images before retrying.' })
      : !current ? jsx('p', { role: 'status', children: 'Preparing your image…' })
      : jsx('img', { src: current.url ?? result.image, alt: result.alt, referrerPolicy: 'no-referrer',
        style: { display: 'block', width: '100%', maxHeight: '55vh', objectFit: 'contain' } }),
    jsxs('figcaption', { style: { display: 'grid', justifyItems: 'start', gap: '.5rem', marginTop: '.8rem' }, children: [
      jsx('span', { style: ink, children: result.laneName }),
      mode && jsxs('label', { style: { ...field, marginBottom: 0 }, children: ['Render locally', jsx('select', {
        className: control, style: inputStyle, value: mode, onChange: e => { setPreview(null); setFailed(false); setMode(e.target.value); },
        children: Object.entries(glyphModes).map(([id, label]) => jsx('option', { value: id, children: label }, id)),
      })] }),
      current && jsx('span', { style: ink, children: current.glyphFailed
        ? `Could not render glyphs locally. The original (${current.width} × ${current.height}) is available below.`
        : `${formatLabel(result.aspectRatio)} • ${current.width} × ${current.height}${mode ? ` • ${glyphModes[mode]} ${current.cols} × ${current.rows} cells` : ' • Native provider image'}` }),
      current && !current.glyphFailed && jsx('a', { href: current.url ?? result.image, download: saveName, children: 'Save image' }),
      current?.textUrl && jsx('a', { href: current.textUrl, download: `${id}-${mode}.txt`, children: 'Save glyph text' }),
      current && mode && jsx('a', { href: result.image, download: `${id}-original.${ext}`,
        children: current.originalSize ? `Save provider original (${current.originalSize})` : 'Save provider original' }),
    ] }),
  ] });
}

function ScopedWorkbench() {
  const host = sdk.host;
  if (!sdk.useValue || !host?.state?.connectionId || !host.state.profile || !host.state.gateway ||
      !host.profileRoutes || !host.requestProfile) {
    return jsx('p', { role: 'status', children: 'This plugin requires a Hermes Desktop build with connection-qualified profile routing.' });
  }
  const connectionId = sdk.useValue(host.state.connectionId);
  const profile = sdk.useValue(host.state.profile);
  const gateway = sdk.useValue(host.state.gateway);
  const epoch = sdk.useGatewayActivationEpoch?.() ?? 0;
  const source = JSON.stringify([connectionId, profile, gateway, epoch]);
  return jsx(Workbench, { source }, source);
}

export default {
  id, name, defaultEnabled: false,
  register(ctx) {
    ctx.register({ id: 'workbench', area: sdk.ROUTES_AREA, data: { path: route }, render: () => jsx(ScopedWorkbench, {}) });
    ctx.register({ id: 'nav', area: sdk.SIDEBAR_NAV_AREA, data: { path: route, label: name, codicon: 'paintcan' } });
  },
};
