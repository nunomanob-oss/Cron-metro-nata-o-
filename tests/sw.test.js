import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');
const sw = readFileSync(resolve(raiz, 'sw.js'), 'utf8');
const lista = JSON.parse(sw.match(/const FICHEIROS = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"').replace(/,\s*\]/, ']'));

describe('service worker (funcionar sem internet)', () => {
  it('todos os ficheiros da lista existem', () => {
    for (const f of lista) {
      const caminho = f === './' ? 'index.html' : f.replace(/^\.\//, '');
      expect(existsSync(resolve(raiz, caminho)), caminho).toBe(true);
    }
  });

  it('guarda todos os módulos JS e o CSS da app', () => {
    const js = readdirSync(resolve(raiz, 'js')).map((f) => `./js/${f}`);
    for (const f of [...js, './css/app.css', './index.html', './manifest.webmanifest']) {
      expect(lista).toContain(f);
    }
  });

  it('o manifesto é JSON válido e aponta para ícones que existem', () => {
    const m = JSON.parse(readFileSync(resolve(raiz, 'manifest.webmanifest'), 'utf8'));
    expect(m.display).toBe('standalone');
    for (const i of m.icons) expect(existsSync(resolve(raiz, i.src))).toBe(true);
  });
});
