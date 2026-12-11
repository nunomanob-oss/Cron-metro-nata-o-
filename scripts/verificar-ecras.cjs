// Verifica o ecrã em iPhone (vertical/horizontal) e iPad: sem scroll, nada fora da faixa, nada sobreposto.
// Uso: servir a pasta (ex.: python3 -m http.server 8765) e correr: node scripts/verificar-ecras.cjs [url]
// Precisa do Playwright com Chromium instalado (não faz parte das dependências do projeto).
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); let falhas = 0;
  const casos = [['iphone-se', devices['iPhone SE']], ['iphone-vert', devices['iPhone 13']], ['iphone-horiz', devices['iPhone 13 landscape']], ['iphone-se-horiz', devices['iPhone SE landscape']], ['ipad', { viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 }], ['ipad-vert', { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2 }]];
  for (const [n, d] of casos) {
    const c = await b.newContext({ ...d }); const p = await c.newPage();
    await p.goto(process.argv[2] || 'http://localhost:8765/'); await p.waitForTimeout(400);
    await p.locator('.faixa').first().dispatchEvent('pointerdown'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      const prob = []; const W = innerWidth, H = innerHeight;
      if (document.documentElement.scrollWidth > W + 1) prob.push('scroll horizontal');
      if (document.documentElement.scrollHeight > H + 1) prob.push('scroll vertical');
      const dentro = (a, f) => a.left >= f.left - 1 && a.right <= f.right + 1 && a.top >= f.top - 1 && a.bottom <= f.bottom + 1;
      const sob = (a, b) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
      document.querySelectorAll('.faixa').forEach((f, i) => {
        const fr = f.getBoundingClientRect();
        const els = ['.nome', '.tempo', '.estado', '.botao-parar', '.botao-repor'].map(s => [s, f.querySelector(s).getBoundingClientRect()]);
        for (const [s, r] of els) if (!dentro(r, fr)) prob.push(`faixa ${i+1}: ${s} fora`);
        for (let a = 0; a < els.length; a++) for (let z = a + 1; z < els.length; z++)
          if (!(els[a][0] === '.tempo' && els[z][0] === '.estado') && sob(els[a][1], els[z][1])) prob.push(`faixa ${i+1}: ${els[a][0]} sobre ${els[z][0]}`);
        const t = f.querySelector('.tempo'); if (t.scrollWidth > t.clientWidth + 1) prob.push(`faixa ${i+1}: tempo cortado`);
      });
      document.querySelectorAll('.barra > *:not([hidden])').forEach(e => { const r = e.getBoundingClientRect(); if (r.right > W + 1) prob.push('barra fora: ' + e.id); });
      return { W, H, prob };
    });
    await p.screenshot({ path: `/tmp/ecra-${n}.png` });
    console.log(n, r.W + 'x' + r.H, r.prob.length ? r.prob.join('; ') : 'OK'); falhas += r.prob.length;
    await c.close();
  }
  await b.close(); process.exit(falhas ? 1 : 0);
})();
