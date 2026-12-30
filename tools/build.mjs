#!/usr/bin/env node
// Build do satélite ozi-device/audio (uma fonte: o ozi-satellite.json).
//
//   1. gera public/ozi-satellite.js (a forma do CDN/standalone: oziConf({ satellites: [url deste arquivo] }));
//      antes, confere o "core" do descritor contra o require do composer.json (B63);
//   2. roda o tools/build-manifest.mjs do core com --satellite: confere o manifesto contra o código e grava a
//      fatia de execução no js/ozi-audio.js.
//
// Uso:  node tools/build.mjs [--check]     (--check: não grava; sai com 1 se algo estiver desatualizado)
// Core: OZI_CORE=<raiz do ozi-ui/core>; sem ele, ../ozi-ui-pkg ou vendor/ozi-ui/core (o primeiro que existir).

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT  = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
let problems = 0;

const desc  = JSON.parse(readFileSync(join(ROOT, 'ozi-satellite.json'), 'utf8'));
const assets = join(ROOT, desc.assets || 'public');

// ── 0. "core" (B63) = o require do composer.json: o CDN avisa pelo mesmo número que o Composer exige ──────
const need = JSON.parse(readFileSync(join(ROOT, 'composer.json'), 'utf8')).require?.['ozi-ui/core'];
if (!/^\d+\.\d+$/.test(desc.core || '') || need !== `^${desc.core}`) {
    problems++;
    console.log(`ERRO     "core" do ozi-satellite.json (${desc.core}) não bate com o require do composer.json (${need})`);
} else console.log(`ok       core mínimo ${desc.core} = require ${need}`);

// ── 1. ozi-satellite.js ──────────────────────────────────────────────────────────────────────
const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const lit = (v, ind) => {
    if (Array.isArray(v)) return '[' + v.map((x) => lit(x, ind)).join(', ') + ']';
    if (v && typeof v === 'object') {
        const pad = ind + '    ';
        return '{\n' + Object.entries(v).map(([k, x]) => `${pad}${/^[a-z_$][\w$]*$/i.test(k) ? k : q(k)}: ${lit(x, pad)}`).join(',\n') + `\n${ind}}`;
    }
    return typeof v === 'string' ? q(v) : JSON.stringify(v);
};
const js = [
    '/*',
    ` * ${desc.package}: forma do CDN/standalone, gerada de ozi-satellite.json por tools/build.mjs; não editar à mão.`,
    ' * Uso: oziConf({ satellites: [\'…/ozi-satellite.js\'] }) (o ozi.js carrega este arquivo depois do core e',
    ' * antes dos plugins). Base = a pasta deste arquivo; a versão vem da URL do CDN (…@1.0.0/…).',
    ' */',
    '(function (window, document) {',
    "    'use strict';",
    '    var me   = document.currentScript;',
    "    var base = me && me.src ? String(me.src).replace(/[^\\/]*(?:[?#].*)?$/, '') : '';",
    '    (window.__oziSatellites = window.__oziSatellites || []).push({',
    `        package: ${q(desc.package)},`,
    ...(desc.core ? [`        core:    ${q(desc.core)},`] : []),
    '        base:    base,',
    `        plugins: ${lit(desc.plugins || {}, '        ')}`,
    '    });',
    '})(window, document);',
    '',
].join('\n');
const out = join(assets, 'ozi-satellite.js');
const old = existsSync(out) ? readFileSync(out, 'utf8').replace(/\r\n/g, '\n') : '';
if (old !== js) {
    if (check) { problems++; console.log('ERRO     public/ozi-satellite.js desatualizado: rode node tools/build.mjs'); }
    else { writeFileSync(out, js); console.log('gerado   public/ozi-satellite.js'); }
} else console.log('ok       public/ozi-satellite.js em dia');

// ── 2. manifesto ─────────────────────────────────────────────────────────────────────────────
const core = [process.env.OZI_CORE, join(ROOT, '../ozi-ui-pkg'), join(ROOT, 'vendor/ozi-ui/core')]
    .filter(Boolean).map((p) => resolve(p)).find((p) => existsSync(join(p, 'tools/build-manifest.mjs')));
if (!core) {
    console.log('ERRO     não achei o core (tools/build-manifest.mjs): defina OZI_CORE=<raiz do ozi-ui/core>');
    process.exit(2);
}
const r = spawnSync(process.execPath, [join(core, 'tools/build-manifest.mjs'), '--satellite', ROOT, ...(check ? ['--check'] : [])], { stdio: 'inherit' });
if (r.status !== 0) problems++;

process.exit(problems ? 1 : 0);
