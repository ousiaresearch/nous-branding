import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';

const mocked = {
  '@hermes/plugin-sdk': 'export const ROUTES_AREA = "routes", SIDEBAR_NAV_AREA = "sidebar";',
  'react': 'export const useEffect = null, useId = null, useRef = null, useState = null;',
  'react/jsx-runtime': 'export const jsx = null, jsxs = null;'
};
registerHooks({ resolve(name, ctx, next) {
  if (Object.hasOwn(mocked, name)) return { url: `data:text/javascript,${encodeURIComponent(mocked[name])}`, shortCircuit: true };
  return next(name, ctx);
}});
const { default: plugin, generateImage, lanes, resolveImageRoute, sourceKey } = await import('../desktop/plugin.js');
import { readFileSync } from 'node:fs';

test('ships the same lanes and variant metadata as the portable skill', () => {
  const source = JSON.parse(readFileSync(new URL('../assets/style-lanes.json', import.meta.url), 'utf8'));
  assert.equal(lanes.length, 18);
  assert.deepEqual(lanes, source.map(({ references, ...publicLane }) => publicLane));
});

test('Glyph Imprint accepts all glyph modes with one native generation and asks for a clean source', async () => {
  const requests = [];
  const host = { request: async (method, params) => {
    requests.push([method, params]);
    return {success:true, image_data:'data:image/png;base64,YQ=='};
  }};
  for (const mode of ['d30', 'ascii', 'braille']) {
    const result = await generateImage(host,'glyph-imprint','Signal Keeper','portrait',mode);
    assert.equal(result.glyphMode,mode);
    assert.match(requests.at(-1)[1].prompt,/no letters or glyphs/i);
  }
  assert.equal(requests.length,3);
  await assert.rejects(generateImage(host,'glyph-imprint','Signal Keeper','portrait','bad'),/glyph/i);
  assert.equal(requests.length,3);
});

test('glyph grids encode ink density with real ASCII, D30 and Unicode Braille', async () => {
  const { encodeGlyphs } = await import('../desktop/plugin.js');
  assert.equal(typeof encodeGlyphs, 'function');
  assert.deepEqual(encodeGlyphs([0,255,120, 255,0,255],3,2,'ascii'), ['@ +', ' @ ']);
  assert.deepEqual(encodeGlyphs([255,0],2,1,'d30'), [' $']);
  assert.deepEqual(encodeGlyphs([0,255, 255,0, 0,255, 255,0],2,4,'braille'), ['⢕']);
  assert.deepEqual(encodeGlyphs(Array(8).fill(255),2,4,'braille'), ['⠀']);
  assert.throws(() => encodeGlyphs([255],1,1,'braille'),/grid/i);
});

test('Cedar Signal gets its dreamlike composition from the provider, not a local overlay', async () => {
  const calls = [];
  const result = await generateImage({ request: async (...args) => {
    calls.push(args);
    return { success: true, image_data: 'data:image/png;base64,YQ==' };
  } }, 'cedar-signal', 'Cedar Listening Station', 'landscape');
  assert.equal(result.finish, undefined);
  assert.equal(result.glyphMode, undefined);
  assert.equal(calls.length, 1);
  assert.match(calls[0][1].prompt, /default.*look straight up/i);
  assert.match(calls[0][1].prompt, /off-center aperture/i);
  assert.match(calls[0][1].prompt, /rain.*curve toward/i);
  assert.match(calls[0][1].prompt, /silver-violet/i);
  assert.match(calls[0][1].prompt, /not a naturalistic landscape photo/i);
});

test('registers the opt-in Ektypoma route under the package identity', () => {
  const entries = [];
  plugin.register({ register: item => entries.push(item) });
  assert.equal(plugin.id, 'ektypoma');
  assert.equal(plugin.name, 'Ektypoma');
  assert.equal(plugin.defaultEnabled, false);
  const manifest = readFileSync(new URL('../plugin.yaml', import.meta.url), 'utf8');
  assert.equal(manifest.match(/^name:\s*(\S+)\s*$/m)?.[1], plugin.id);
  assert.match(manifest, /^capabilities: \[\]$/m, 'no renderer permissions; manifest capabilities use the list form');
  assert.deepEqual(entries.map(x => x.data.path), ['/ektypoma', '/ektypoma']);
  assert.equal(entries[1].data.label, 'Ektypoma');
  assert.equal(typeof entries[0].render, 'function');
});

test('dispatches once through the core image.generate RPC without a provider override', async () => {
  const calls = [];
  const host = { request: async (...args) => {
    calls.push(args);
    return { available: true, success: true, image_data: 'data:image/png;base64,YQ==', image: '/remote/output.png' };
  }};
  const result = await generateImage(host, 'newspaper', '  Field atlas  ', 'portrait');
  assert.equal(result.image, 'data:image/png;base64,YQ==');
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'image.generate');
  assert.deepEqual(Object.keys(calls[0][1]).sort(), ['aspect_ratio', 'max_bytes', 'prompt']);
  assert.equal(calls[0][1].aspect_ratio, 'portrait');
  assert.match(calls[0][1].prompt, /Field atlas/);
  assert.match(calls[0][1].prompt, /mail-order insert/);
  assert.match(calls[0][1].prompt, /portrait.*2:3/i);
});

test('only the exact native pixel ratio is accepted', async () => {
  const { matchesNativeRatio } = await import('../desktop/plugin.js');
  assert.equal(matchesNativeRatio(1536, 1024, 'portrait'), false);
  assert.equal(matchesNativeRatio(1024, 1536, 'portrait'), true);
  assert.equal(matchesNativeRatio(1024, 1535, 'portrait'), false);
  assert.equal(matchesNativeRatio(3000, 2000, 'landscape'), true);
  assert.equal(matchesNativeRatio(1254, 1254, 'square'), true);
  assert.equal(matchesNativeRatio(1000, 1001, 'square'), false);
  assert.equal(matchesNativeRatio(0, 0, 'square'), false);
  assert.equal(matchesNativeRatio(1024, 1536, '__proto__'), false);
});

test('does not send a blank request, accept a script URL, or retry a failure', async () => {
  let calls = 0;
  const unsafe = { request: async () => { calls++; return { success: true, image: 'javascript:alert(1)' }; } };
  const failed = { request: async () => { calls++; throw new Error('timeout'); } };
  await assert.rejects(generateImage(unsafe, 'newspaper', ' ', 'portrait'), /subject/i);
  assert.equal(calls, 0);
  await assert.rejects(generateImage(unsafe, 'newspaper', 'Atlas', 'portrait'), /preview/i);
  await assert.rejects(generateImage(failed, 'newspaper', 'Atlas', 'portrait'), /timeout/i);
  assert.equal(calls, 2);
});

test('recognizes backend absence without loading provider URLs on the client', async () => {
  await assert.rejects(generateImage({ request: async () => ({ available: false, success: false }) }, 'newspaper', 'Atlas', 'square'), /not configured/);
  for (const image of ['https://example.com/atlas.png', '/remote/output.png', 'data:image/svg+xml;base64,YQ==']) {
    await assert.rejects(generateImage({ request: async () => ({ success: true, image }) }, 'newspaper', 'Atlas', 'square'), /safe preview/);
  }
});

test('classifies provider-returned timeouts without leaking error details or retrying', async () => {
  let calls = 0;
  const host = { request: async () => {
    calls++;
    return { available: true, success: false, error: 'ReadTimeout: do not expose raw detail' };
  }};
  await assert.rejects(generateImage(host, 'newspaper', 'Atlas', 'square'), error => /timeout/i.test(error.message) && !error.message.includes('raw detail'));
  assert.equal(calls, 1);
});

test('recognizes the native Krea polling deadline even without a timeout type', async () => {
  const host = { request: async () => ({ available: true, success: false, error: 'Krea generation job private-id did not complete within 180s' }) };
  await assert.rejects(generateImage(host, 'newspaper', 'Atlas', 'square'), error => /timeout/i.test(error.message) && !error.message.includes('private-id'));
});

test('route resolution is connection-qualified and discards a pending same-name switch', async () => {
  let connectionId = 'old';
  const host = {
    state: { connectionId: { get: () => connectionId }, profile: { get: () => 'default' }, gateway: { get: () => 'open' } },
    profileRoutes: async () => [
      { connectionId: 'old', profile: 'default', targetProfile: 'one', mode: 'remote' },
      { connectionId: 'new', profile: 'default', targetProfile: 'two', mode: 'remote' },
    ],
    requestProfile: async () => { throw Error('resolving route must not generate'); },
  };
  const readSource = () => sourceKey(host, 2);
  assert.equal((await resolveImageRoute(host, readSource, readSource())).targetProfile, 'one');
  const pending = resolveImageRoute(host, readSource, readSource());
  connectionId = 'new';
  await assert.rejects(pending, /changed/);
  assert.equal((await resolveImageRoute(host, readSource, readSource())).targetProfile, 'two');
  host.profileRoutes = async () => [];
  await assert.rejects(resolveImageRoute(host, readSource, readSource()), /route/);
});
