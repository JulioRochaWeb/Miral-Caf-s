/* Partes comuns: cabeçalho, super menu, menu mobile, sacola, rodapé. */
(() => {
  const M = window.MIRAL;
  const img = s => `assets/img/${s}.webp`;
  const page = document.body.dataset.page || 'home';

  /* ---------- sacola (localStorage) ---------- */
  const KEY = 'miral-sacola';
  const cart = {
    get: () => JSON.parse(localStorage.getItem(KEY) || '[]'),
    set: items => { localStorage.setItem(KEY, JSON.stringify(items)); renderCart(); },
    add(id, size, grind, qty = 1) {
      const p = M.find(id); const s = p.sizes.find(x => x.label === size) || p.sizes[0];
      const g = grind || p.grinds[0] || '';
      const items = cart.get(); const key = `${id}|${s.label}|${g}`;
      const it = items.find(i => i.key === key);
      if (it) it.qty += qty; else items.push({ key, id, size: s.label, grind: g, price: s.price, qty });
      cart.set(items);
    },
    total: () => cart.get().reduce((t, i) => t + i.price * i.qty, 0),
    count: () => cart.get().reduce((t, i) => t + i.qty, 0)
  };
  M.cart = cart;

  /* ---------- cabeçalho ---------- */
  const megaCards = M.products.map(p => `
    <a class="mega-card" href="produto.html?p=${p.id}" data-cat="${p.cat}">
      <span class="mega-card__img ${p.render ? 'is-render bg-' + p.cardBg : ''}"><img src="${img(p.card)}" alt="${p.name}" loading="lazy"></span>
      <span class="mega-card__foot"><span>${p.name.replace('Miral ', '')}</span><i class="plus" aria-hidden="true"></i></span>
    </a>`).join('');

  const header = document.createElement('header');
  header.className = 'site-header' + (document.body.dataset.header === 'solid' ? ' is-solid' : '');
  header.innerHTML = `
    <nav class="nav" aria-label="Principal">
      <div class="nav__left">
        <button class="nav__burger" aria-label="Abrir menu" data-open-menu><span></span><span></span></button>
        <button class="nav__link nav__mega-btn" aria-expanded="false" data-mega-btn>Produtos <i class="plus" aria-hidden="true"></i></button>
        <a class="nav__link" href="index.html#rituais">Rituais</a>
        <a class="nav__link" href="index.html#origem">Sobre nós</a>
        <a class="nav__link" href="index.html#duvidas">Dúvidas</a>
      </div>
      <a class="nav__logo" href="index.html" aria-label="Miral, página inicial">${M.logo}</a>
      <div class="nav__right">
        <button class="nav__bag" aria-label="Abrir sacola" data-open-cart>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="nav__count" data-cart-count>0</span>
        </button>
        <a class="btn btn--primary btn--sm nav__cta" href="index.html#produtos">Comprar</a>
      </div>
    </nav>
    <div class="mega" data-mega hidden>
      <div class="mega__side">
        <div class="seg" role="tablist">
          <button class="seg__btn is-on" data-mega-filter="all">Todos</button>
          <button class="seg__btn" data-mega-filter="dia">Para o dia</button>
          <button class="seg__btn" data-mega-filter="noite">Para a noite</button>
        </div>
        <ul class="mega__list">
          <li><a href="produto.html?p=amanhecer">Cafés em grãos</a></li>
          <li><a href="produto.html?p=noturno">Cafés moídos</a></li>
          <li><a href="produto.html?p=dupla">Kits e presentes</a></li>
          <li><a href="produto.html?p=ecobag">Acessórios</a></li>
          <li><a href="index.html#assinatura">Assinatura</a></li>
        </ul>
        <a class="link-arrow" href="index.html#produtos">Ver todos os produtos</a>
      </div>
      <div class="mega__cards">${megaCards}</div>
    </div>`;
  document.body.prepend(header);

  // super menu
  const megaBtn = header.querySelector('[data-mega-btn]');
  const mega = header.querySelector('[data-mega]');
  const setMega = open => { mega.hidden = !open; megaBtn.setAttribute('aria-expanded', open); header.classList.toggle('mega-open', open); };
  megaBtn.addEventListener('click', e => { e.stopPropagation(); setMega(mega.hidden); });
  document.addEventListener('click', e => { if (!header.contains(e.target)) setMega(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMega(false); closeCart(); closeMenu(); } });
  header.querySelectorAll('[data-mega-filter]').forEach(b => b.addEventListener('click', () => {
    header.querySelectorAll('[data-mega-filter]').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.megaFilter;
    header.querySelectorAll('.mega-card').forEach(c => { c.hidden = !(f === 'all' || c.dataset.cat === f || (c.dataset.cat === 'kit')); });
  }));

  // cabeçalho muda ao rolar
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > window.innerHeight * 0.08);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- menu mobile ---------- */
  const menu = document.createElement('div');
  menu.className = 'mmenu'; menu.hidden = true;
  menu.innerHTML = `
    <div class="mmenu__top"><a class="nav__logo" href="index.html">${M.logo}</a><button class="icon-btn" aria-label="Fechar menu" data-close-menu>×</button></div>
    <p class="eyebrow">Produtos</p>
    <div class="mmenu__cards">${megaCards}</div>
    <ul class="mmenu__list">
      <li><a href="index.html#produtos">Todos os produtos</a></li>
      <li><a href="index.html#rituais">Rituais</a></li>
      <li><a href="index.html#origem">Sobre nós</a></li>
      <li><a href="index.html#duvidas">Dúvidas</a></li>
    </ul>
    <a class="btn btn--primary btn--block" href="index.html#produtos">Comprar cafés</a>`;
  document.body.append(menu);
  const openMenu = () => { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); document.body.classList.add('lock'); };
  const closeMenu = () => { menu.classList.remove('is-open'); document.body.classList.remove('lock'); setTimeout(() => menu.hidden = true, 300); };
  header.querySelector('[data-open-menu]').addEventListener('click', openMenu);
  menu.querySelector('[data-close-menu]').addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- sacola (gaveta) ---------- */
  const drawer = document.createElement('aside');
  drawer.className = 'drawer'; drawer.setAttribute('aria-label', 'Sacola'); drawer.hidden = true;
  drawer.innerHTML = `
    <div class="drawer__scrim" data-close-cart></div>
    <div class="drawer__panel">
      <div class="drawer__head"><h2>Sacola</h2><button class="icon-btn" aria-label="Fechar sacola" data-close-cart>×</button></div>
      <div class="drawer__ship"><span>Frete grátis a partir de R$ 150,00</span><div class="bar"><i data-ship-bar></i></div><small data-ship-msg></small></div>
      <ul class="drawer__items" data-cart-items></ul>
      <div class="drawer__foot">
        <div class="row"><span>Subtotal</span><strong data-cart-total>R$ 0,00</strong></div>
        <p class="muted small">Entrega e descontos calculados no checkout.</p>
        <a class="btn btn--primary btn--block" href="checkout.html">Finalizar compra</a>
        <button class="btn btn--ghost btn--block" data-close-cart>Continuar comprando</button>
      </div>
    </div>`;
  document.body.append(drawer);
  function openCart() { drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('is-open')); document.body.classList.add('lock'); }
  function closeCart() { drawer.classList.remove('is-open'); document.body.classList.remove('lock'); setTimeout(() => drawer.hidden = true, 350); }
  M.openCart = openCart;
  header.querySelector('[data-open-cart]').addEventListener('click', openCart);
  drawer.querySelectorAll('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));

  function renderCart() {
    const items = cart.get();
    document.querySelectorAll('[data-cart-count]').forEach(e => { e.textContent = cart.count(); e.classList.toggle('is-zero', !cart.count()); });
    const list = drawer.querySelector('[data-cart-items]');
    list.innerHTML = items.length ? items.map(i => {
      const p = M.find(i.id);
      return `<li class="ci">
        <span class="ci__img ${p.render ? 'is-render bg-' + p.cardBg : ''}"><img src="${img(p.card)}" alt=""></span>
        <div class="ci__body">
          <div class="ci__top"><strong>${p.name}</strong><span>${M.money(i.price * i.qty)}</span></div>
          <small class="muted">${[i.size, i.grind].filter(Boolean).join(' · ')}</small>
          <div class="ci__actions">
            <div class="qty qty--sm"><button data-q="-1" data-k="${i.key}" aria-label="Diminuir">−</button><span>${i.qty}</span><button data-q="1" data-k="${i.key}" aria-label="Aumentar">+</button></div>
            <button class="link-sm" data-rm="${i.key}">Remover</button>
          </div>
        </div></li>`;
    }).join('') : `<li class="empty"><p>Sua sacola está vazia.</p><a class="link-arrow" href="index.html#produtos">Ver os cafés</a></li>`;
    const t = cart.total();
    drawer.querySelector('[data-cart-total]').textContent = M.money(t);
    const falta = Math.max(0, 150 - t);
    drawer.querySelector('[data-ship-bar]').style.width = Math.min(100, t / 150 * 100) + '%';
    drawer.querySelector('[data-ship-msg]').textContent = falta ? `Faltam ${M.money(falta)} para o frete grátis.` : 'Você ganhou frete grátis.';
    document.dispatchEvent(new CustomEvent('cart:change'));
  }
  drawer.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'); const rm = e.target.closest('[data-rm]');
    if (q) { const items = cart.get(); const it = items.find(i => i.key === q.dataset.k); it.qty += +q.dataset.q; cart.set(items.filter(i => i.qty > 0)); }
    if (rm) cart.set(cart.get().filter(i => i.key !== rm.dataset.rm));
  });
  renderCart();

  /* adicionar rápido nos cards */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return; e.preventDefault();
    cart.add(b.dataset.add, b.dataset.size, b.dataset.grind);
    toast(`${M.find(b.dataset.add).name} foi para a sacola.`); openCart();
  });

  /* ---------- aviso ---------- */
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t);
  let tm; function toast(msg) { t.textContent = msg; t.classList.add('is-on'); clearTimeout(tm); tm = setTimeout(() => t.classList.remove('is-on'), 2400); }
  M.toast = toast;

  /* ---------- rodapé ---------- */
  if (page !== 'checkout') {
    const f = document.createElement('footer');
    f.className = 'footer';
    f.innerHTML = `
      <img class="footer__bg" src="${img('foto-dupla-cafeteria-graos')}" alt="Miral Amanhecer e Noturno lado a lado" loading="lazy">      <div class="footer__card">
        <div class="footer__col footer__brand">
          <a class="footer__logo" href="index.html" aria-label="Miral, página inicial">${M.logo}</a>
          <h2>Origem, torra e cuidado.<br>Em cada pacote.</h2>
          <div class="footer__ctas"><a class="btn-cta" href="index.html#produtos"><span class="btn-cta__label">Comprar cafés</span><span class="btn-cta__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span></a><span class="footer__hint">Frete grátis a partir de R$ 150</span></div>
          <div class="footer__links">
            <div><p class="eyebrow">Produtos</p><a href="produto.html?p=amanhecer">Amanhecer</a><a href="produto.html?p=noturno">Noturno</a><a href="produto.html?p=dupla">Kits</a><a href="produto.html?p=ecobag">Acessórios</a></div>
            <div><p class="eyebrow">Miral</p><a href="index.html#origem">Sobre nós</a><a href="index.html#rituais">Rituais</a><a href="index.html#assinatura">Assinatura</a><a href="index.html#duvidas">Dúvidas</a></div>
          </div>
        </div>
        <div class="footer__col">
          <ul class="footer__contact"><li>ola@miralcafes.com.br</li><li>WhatsApp (11) 98765-4321</li><li>Rua dos Torradores, 210 · Vila Madalena, São Paulo – SP</li></ul>
          <div class="footer__links">
            <div><p class="eyebrow">Ajuda</p><a href="#">Falar com a Miral</a><a href="index.html#duvidas">Perguntas frequentes</a><a href="#">Entregas</a><a href="#">Trocas</a></div>
            <div><p class="eyebrow">Legal</p><a href="#">Privacidade</a><a href="#">Cookies</a><a href="#">Termos de uso</a></div>
          </div>
          <p class="footer__legal">© 2026 Miral Cafés. Projeto conceitual, com preços e dados fictícios.</p>
        </div>
      </div>`;
    document.body.append(f);
  }

  /* ---------- acordeões e animação de entrada ---------- */
  document.addEventListener('click', e => {
    const h = e.target.closest('.acc__head'); if (!h) return;
    const item = h.parentElement; const open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open); h.setAttribute('aria-expanded', open);
  });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // títulos palavra por palavra
  function split(el) {
    if (el.dataset.splitDone) return; el.dataset.splitDone = 1; let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  }

  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  M.reveal = root => {
    const r = root || document;
    r.querySelectorAll('[data-split]').forEach(el => { split(el); io.observe(el); });
    // atraso em cascata para irmãos
    const seen = new Set();
    r.querySelectorAll('[data-reveal]:not(.is-in)').forEach(el => {
      const p = el.parentElement; if (!seen.has(p)) { seen.add(p); [...p.children].filter(c => c.hasAttribute('data-reveal')).forEach((c, k) => c.style.setProperty('--d', Math.min(k, 6) * 0.09 + 's')); }
      io.observe(el);
    });
    beans = [...document.querySelectorAll('.bean')]; packs = [...document.querySelectorAll('[data-pack]')];
  };

  /* paralaxe dos grãos, zoom da coleção e embalagens do CTA */
  let beans = [], packs = [];
  const zoom = document.querySelector('[data-zoom]');
  const zCard = zoom && zoom.querySelector('[data-zoom-card]');
  const zContent = zoom && zoom.querySelector('[data-zoom-content]');
  const ease = t => 1 - Math.pow(1 - t, 3);
  let ticking = false;
  function frame() {
    ticking = false; const vh = innerHeight;
    beans.forEach(b => {
      const r = b.getBoundingClientRect(); if (r.bottom < -vh * .5 || r.top > vh * 1.5) return;
      const off = (r.top + r.height / 2 - vh / 2);
      const sp = +b.dataset.speed || .2;
      b.style.setProperty('--py', (off * sp).toFixed(1) + 'px');
      b.style.setProperty('--pr', (off * sp * .25).toFixed(1) + 'deg');
    });
    if (zoom && zCard && innerWidth > 1024) {
      const r = zoom.getBoundingClientRect();
      const p = ease(Math.min(1, Math.max(0, 1 - r.top / vh)));
      const iy = (1 - p) * 9, ix = (1 - p) * 8, rad = (1 - p) * 2.2;
      zCard.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${rad}rem)`;
      zContent.style.transform = `scale(${0.9 + p * 0.1})`;
      zContent.style.opacity = (0.35 + p * 0.65).toFixed(3);
    } else if (zCard) { zCard.style.clipPath = ''; zContent.style.transform = ''; zContent.style.opacity = ''; }
    packs.forEach((el, k) => {
      const r = el.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (r.top - vh * .15) / vh));
      el.style.setProperty('--pp', ease(p).toFixed(3));
    });
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  if (!reduce) { addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); }
  M.reveal(); frame();
})();
