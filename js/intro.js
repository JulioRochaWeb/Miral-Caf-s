/* Abertura: a logo Miral é desenhada letra por letra, ganha cor, recebe um brilho e sai.
   Aparece uma vez por sessão. O overlay [data-intro] já está no HTML para cobrir a página desde o início. */
(() => {
  const root = document.documentElement;
  const el = document.querySelector('[data-intro]');
  if (!el) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!root.classList.contains('is-intro') || reduce) { root.classList.remove('is-intro'); el.remove(); return; }

  /* monta a logo a partir do SVG oficial */
  const tmp = document.createElement('div');
  tmp.innerHTML = window.MIRAL.logo;
  const src = tmp.querySelector('svg');
  const ds = [...src.querySelectorAll('path')].map(p => p.getAttribute('d'));
  const vb = src.getAttribute('viewBox');
  const [, , W, H] = vb.split(' ').map(Number);
  const paths = ds.map((d, i) => `<path class="intro__stroke" style="--i:${i}" d="${d}"/>`).join('');
  el.innerHTML = `
    <div class="intro__logo">
      <svg viewBox="${vb}" aria-hidden="true">
        <defs>
          <clipPath id="intro-clip">${ds.map(d => `<path d="${d}"/>`).join('')}</clipPath>
          <linearGradient id="intro-shine" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stop-color="#fff3df" stop-opacity="0"/>
            <stop offset=".5" stop-color="#fff3df" stop-opacity=".95"/>
            <stop offset="1" stop-color="#fff3df" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <g class="intro__paths">${paths}</g>
        <g clip-path="url(#intro-clip)"><rect class="intro__shine" x="${-W * 0.35}" y="-20" width="${W * 0.35}" height="${H + 40}" fill="url(#intro-shine)" style="--w:${W * 1.4}px"/></g>
      </svg>
    </div>
    <p class="intro__tag">Cafés especiais do Brasil</p>`;

  /* traço: cada letra é desenhada em sequência (M, i/r, a, l) */
  const ease = 'cubic-bezier(.55, .1, .25, 1)';
  el.querySelectorAll('.intro__stroke').forEach((p, i) => {
    const len = Math.ceil(p.getTotalLength());
    p.style.strokeDasharray = `${len}px ${len}px`;
    p.animate([{ strokeDashoffset: `${len}px` }, { strokeDashoffset: '0px' }],
      { duration: 1300, delay: 120 + i * 330, easing: ease, fill: 'both' });
  });

  /* sequência: traço → cor → brilho → saída, esperando a página carregar (com limite) */
  const shine = el.querySelector('.intro__shine');
  const timers = [
    setTimeout(() => el.classList.add('is-fill'), 2200),
    setTimeout(() => shine.animate([{ transform: 'translateX(0px)' }, { transform: `translateX(${W * 1.4}px)` }],
      { duration: 1100, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'forwards' }), 2750)
  ];
  const loaded = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }));
  const cap = new Promise(r => setTimeout(r, 6500));
  const minTime = new Promise(r => setTimeout(r, 3900));
  let gone = false;
  function leave() {
    if (gone) return; gone = true;
    timers.forEach(clearTimeout);
    el.classList.add('is-fill', 'is-out');
    root.classList.remove('is-intro');
    try { sessionStorage.setItem('miral-intro', '1'); } catch (e) {}
    setTimeout(() => el.remove(), 1100);
  }
  Promise.all([minTime, Promise.race([loaded, cap])]).then(leave);
  el.addEventListener('click', leave);
})();
