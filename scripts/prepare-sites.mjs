import { cp, mkdir, rm, writeFile } from 'node:fs/promises';

const angularOutput = 'dist/travel-fisher/browser';
const assetOutput = 'dist/client';
await rm(assetOutput, { recursive: true, force: true });
await mkdir('dist/server', { recursive: true });
await cp(angularOutput, assetOutput, { recursive: true });
await writeFile('dist/server/index.js', `export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;
    const url = new URL(request.url);
    url.pathname = '/index.html';
    return env.ASSETS.fetch(new Request(url, request));
  }
};\n`);
