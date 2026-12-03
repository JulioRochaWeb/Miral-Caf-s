// Gera os prints das cenas principais do site Miral (desktop e mobile).
// Uso: node prints.js  (com o servidor local rodando em http://localhost:8780)
const path = require('path');
const fs = require('fs');
const { chromium } = require(path.join(process.env.USERPROFILE, '.claude/skills/motion-studio/node_modules/playwright'));

const BASE = 'http://localhost:8780';
const OUT = path.resolve(__dirname, '../../10 - Prints do site');
const wait = ms => new Promise(r => setTimeout(r, ms));

async function prep(page) {
  await page.evaluate(() => {
    document.querySelectorAll('[data-reveal],[data-split]').forEach(e => e.classList.add('is-in'));
    document.querySelectorAll('.toast').forEach(t => t.classList.remove('is-on'));
  });
}
async function scrollTo(page, sel, offset = 0) {
  await page.evaluate(([s, o]) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + o); }, [sel, offset]);
  await wait(1600); await prep(page); await wait(900);
}
async function shot(page, dir, name) {
  await page.evaluate(() => document.querySelectorAll('.toast').forEach(t => t.classList.remove('is-on'))); await wait(500);
  const f = path.join(OUT, dir, name + '.jpg');
  await page.screenshot({ path: f, type: 'jpeg', quality: 90 });
  console.log('ok', dir, name);
}
async function home(page) { await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' }); await wait(1500); await prep(page); }

(async () => {
  for (const d of ['desktop', 'mobile']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
  const browser = await chromium.launch();

  /* ---------------- desktop ---------------- */
  let ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  let page = await ctx.newPage();
  await page.addInitScript(() => localStorage.setItem('miral-sacola', JSON.stringify([{ key: 'amanhecer|250 g|Em grãos', id: 'amanhecer', size: '250 g', grind: 'Em grãos', price: 54.9, qty: 1 }, { key: 'noturno|250 g|Para coado', id: 'noturno', size: '250 g', grind: 'Para coado', price: 54.9, qty: 2 }])));

  // hero: os três slides
  await home(page);
  const heroSlide = async (i, name) => {
    await page.evaluate(n => document.querySelectorAll('[data-hero-dots] button')[n].click(), i);
    await wait(2600); await shot(page, 'desktop', name);
  };
  await heroSlide(2, '01-hero-noturno');
  await heroSlide(0, '02-hero-reveal-amanhecer');
  await heroSlide(1, '03-hero-preparo');

  // super menu
  await page.click('[data-mega-btn]'); await wait(900); await shot(page, 'desktop', '04-super-menu');
  await page.keyboard.press('Escape'); await wait(400);

  await scrollTo(page, '#t-explore', -140); await shot(page, 'desktop', '05-explore');
  await scrollTo(page, '#produtos', -150);
  await page.hover('.pcard'); await wait(700); await shot(page, 'desktop', '06-produtos');
  await scrollTo(page, '#origem', 0); await wait(600); await shot(page, 'desktop', '07-colecao-3d');
  await scrollTo(page, '#rituais', 40); await shot(page, 'desktop', '08-ritual');
  await scrollTo(page, '#assinatura', -150); await shot(page, 'desktop', '09-bento');
  await scrollTo(page, '#duvidas', -150); await shot(page, 'desktop', '10-duvidas');
  await scrollTo(page, '.cta', 0); await shot(page, 'desktop', '11-cta');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await wait(1200); await shot(page, 'desktop', '12-rodape');

  // produto
  await page.goto(BASE + '/produto.html?p=amanhecer', { waitUntil: 'networkidle' }); await wait(1500); await prep(page);
  await shot(page, 'desktop', '13-produto-amanhecer');
  await page.goto(BASE + '/produto.html?p=noturno', { waitUntil: 'networkidle' }); await wait(1500); await prep(page);
  await shot(page, 'desktop', '14-produto-noturno');
  await page.click('[data-open-cart]'); await wait(900); await shot(page, 'desktop', '15-sacola');

  // checkout
  await page.goto(BASE + '/checkout.html', { waitUntil: 'networkidle' }); await wait(1200);
  await shot(page, 'desktop', '16-checkout');
  await page.click('[data-co] button[type=submit]'); await wait(900); await shot(page, 'desktop', '17-pedido-confirmado');
  await ctx.close();

  /* ---------------- mobile ---------------- */
  ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  page = await ctx.newPage();
  await page.addInitScript(() => localStorage.setItem('miral-sacola', JSON.stringify([{ key: 'amanhecer|250 g|Em grãos', id: 'amanhecer', size: '250 g', grind: 'Em grãos', price: 54.9, qty: 1 }])));
  await home(page);
  await page.evaluate(() => document.querySelectorAll('[data-hero-dots] button')[2].click()); await wait(2600);
  await shot(page, 'mobile', '01-hero-noturno');
  await page.evaluate(() => document.querySelectorAll('[data-hero-dots] button')[0].click()); await wait(2600);
  await shot(page, 'mobile', '02-hero-reveal-amanhecer');
  await page.click('[data-open-menu]'); await wait(900); await shot(page, 'mobile', '03-menu');
  await page.click('[data-close-menu]'); await wait(500);
  await scrollTo(page, '#produtos', -90); await shot(page, 'mobile', '04-produtos');
  await scrollTo(page, '#origem', 40); await shot(page, 'mobile', '05-colecao-3d');
  await scrollTo(page, '.cta', 0); await shot(page, 'mobile', '06-cta');
  await page.goto(BASE + '/produto.html?p=amanhecer', { waitUntil: 'networkidle' }); await wait(1500); await prep(page);
  await shot(page, 'mobile', '07-produto');
  await page.evaluate(() => window.scrollTo(0, 620)); await wait(900); await prep(page); await shot(page, 'mobile', '08-produto-opcoes');
  await page.click('[data-sticky-add]'); await wait(900); await shot(page, 'mobile', '09-sacola');
  await page.goto(BASE + '/checkout.html', { waitUntil: 'networkidle' }); await wait(1200); await shot(page, 'mobile', '10-checkout');
  await browser.close();
})();
