// @ts-nocheck
/* Home v3 · motion. GSAP 3 + ScrollTrigger + SplitText + Lenis (pacotes npm).
   Portado do protótipo v3 aprovado. Diferenças: cores dos canvases seguem o tema,
   números formatados no idioma da página, alternância de tema e formulário de contato. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

(() => {
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desk = () => matchMedia('(min-width: 761px)').matches;
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
gsap.registerPlugin(ScrollTrigger, SplitText);
const claro = () => document.documentElement.getAttribute('data-theme') === 'light';
const E_OUT = 'expo.out', E_IO = 'power4.inOut';
const IJ = 'M72.2 661.8 L0 662 L270 192.3 L293 155.8 L364 282.5 L144.5 661.5Z M462.1 661.3 L170 660.1 L241.8 536.5 L534.1 536 L535.2 533 L462 405.1 L417.2 473 L348 348.2 L461.3 155.9 L754.1 660.2Z M378 250 L306 123.7 L378.8 0 L450.3 123.5Z';

/* ---------- rolagem suave ---------- */
let lenis = null;
if (!reduz) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const alvo = id === '#top' ? 0 : $(id); if (alvo === null) return;
  e.preventDefault(); fecharMenu();
  lenis ? lenis.scrollTo(alvo, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : (alvo === 0 ? scrollTo(0, 0) : alvo.scrollIntoView());
}));

/* ---------- cursor ---------- */
const cur = $('.cursor');
if (!reduz && matchMedia('(hover:hover) and (min-width:901px)').matches) {
  const qx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
  addEventListener('pointermove', e => { qx(e.clientX); qy(e.clientY); });
  $$('[data-cursor]').forEach(el => { el.addEventListener('pointerenter', () => cur.classList.add('ver')); el.addEventListener('pointerleave', () => cur.classList.remove('ver')); });
} else cur.remove();

/* ---------- menu ---------- */
const menu = $('#menu'), burger = $('.nav__burger');
let menuTl = null;
function abrirMenu() {
  document.body.classList.add('menu-aberto'); burger.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false'); lenis && lenis.stop();
  gsap.set(menu, { visibility: 'visible' });
  menuTl = gsap.timeline()
    .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: reduz ? 0 : .8, ease: E_IO })
    .from($$('li a', menu), { yPercent: 110, duration: reduz ? 0 : .8, stagger: .06, ease: E_OUT }, '-=.35')
    .from('.menu__pe', { opacity: 0, duration: .4 }, '-=.4');
}
function fecharMenu() {
  if (!document.body.classList.contains('menu-aberto')) return;
  document.body.classList.remove('menu-aberto'); burger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); lenis && lenis.start();
  gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: reduz ? 0 : .6, ease: E_IO, onComplete: () => gsap.set(menu, { visibility: 'hidden' }) });
}
burger.addEventListener('click', () => document.body.classList.contains('menu-aberto') ? fecharMenu() : abrirMenu());
addEventListener('keydown', e => { if (e.key === 'Escape') fecharMenu(); });

/* ---------- nav compacta / oculta + progresso + capítulo ---------- */
const nav = $('#nav');
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
  nav.classList.toggle('compacta', s.scroll() > 120);
  if (!document.body.classList.contains('menu-aberto')) nav.classList.toggle('oculta', s.direction === 1 && s.scroll() > 600 && Math.abs(s.getVelocity()) > 400);
  if (s.direction === -1) nav.classList.remove('oculta');
  gsap.set('.prog__barra', { scaleY: s.progress });
}});

/* ---------- utilidades de revelação ---------- */
function linhas(el, extra = {}) {
  return SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
    onSplit: self => gsap.from(self.lines, { yPercent: 115, duration: 1.1, stagger: .085, ease: E_OUT, ...extra }) });
}
function revelacoes() {
  $$('[data-linhas]').forEach(el => { if (el.closest('.hero')) return; linhas(el, { scrollTrigger: { trigger: el, start: 'top 85%', once: true } }); });
  ScrollTrigger.batch('[data-sobe]:not(.hero [data-sobe])', { start: 'top 88%', once: true,
    onEnter: b => gsap.fromTo(b, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .09, ease: E_OUT, overwrite: true }) });
  gsap.set('[data-sobe]:not(.hero [data-sobe])', { opacity: 0 });
}

/* ---------- PRELOADER: partículas (ruído) convergem para o IJ (sinal) ---------- */
function preloader() {
  return new Promise(res => {
    const pre = $('.pre'), cv = $('#preCanvas'), n = $('#preN');
    if (reduz) { pre.remove(); return res(); }
    const dpr = Math.min(devicePixelRatio, 2), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr);
    const lw = Math.min(W * .42, 300), sc = lw / 754, lh = 662 * sc, ox = (W - lw) / 2, oy = (H - lh) / 2 - 10;
    const off = document.createElement('canvas'); off.width = W; off.height = H; const oc = off.getContext('2d');
    oc.setTransform(sc, 0, 0, sc, ox, oy); oc.fill(new Path2D(IJ));
    const d = oc.getImageData(0, 0, W, H).data, pts = [], step = W < 600 ? 4 : 5;
    for (let y = Math.floor(oy); y < oy + lh; y += step) for (let x = Math.floor(ox); x < ox + lw; x += step) if (d[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
    const P = pts.map(([tx, ty]) => ({ tx, ty, x: Math.random() * W, y: Math.random() * H, r: Math.random() }));
    const st = { t: 0 };
    const draw = () => {
      c.clearRect(0, 0, W, H);
      const e = st.t;
      for (const p of P) {
        const k = Math.min(1, Math.max(0, (e * 1.25 - p.r * .25)));
        const ke = 1 - Math.pow(1 - k, 4);
        const jx = (1 - ke) * Math.sin(p.r * 50 + e * 9) * 18, jy = (1 - ke) * Math.cos(p.r * 70 + e * 7) * 18;
        const x = p.x + (p.tx - p.x) * ke + jx, y = p.y + (p.ty - p.y) * ke + jy;
        c.fillStyle = ke > .98 ? (claro() ? '#3C096C' : '#FFFFFF') : (p.r > .5 ? (claro() ? '#7B5BA8' : '#C7B2EA') : (claro() ? '#B9A6D6' : '#6E5A8F'));
        const s = 1.2 + ke * (step - 2.2);
        c.fillRect(x, y, s, s);
      }
    };
    document.fonts.ready.then(() => {
      gsap.timeline({ onComplete: res })
        .to(st, { t: 1, duration: 1.7, ease: 'power2.inOut', onUpdate: () => { draw(); n.textContent = String(Math.round(st.t * 100)).padStart(3, '0'); } })
        .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: E_IO, delay: .25 })
        .add(() => pre.remove());
    });
  });
}

/* ---------- HERO: retícula que resolve na foto real (ruído → sinal) ---------- */
function reticula() {
  const cv = $('#heroPontos'), img = $('#heroImg'), box = $('#heroFoto');
  const st = { t: 0, a: 1 };
  if (reduz) { cv.remove(); return { st, play: () => gsap.timeline() }; }
  gsap.set(img, { opacity: 0, clipPath: 'inset(100% 0 0 0)' });
  let dots = [], W = 0, H = 0, c;
  const prep = () => {
    W = box.clientWidth; H = box.clientHeight; const dpr = Math.min(devicePixelRatio, 2);
    cv.width = W * dpr; cv.height = H * dpr; c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const o = document.createElement('canvas'); o.width = W; o.height = H; const oc = o.getContext('2d', { willReadFrequently: true });
    const r = Math.min(W / img.naturalWidth, H / img.naturalHeight), iw = img.naturalWidth * r, ih = img.naturalHeight * r;
    oc.drawImage(img, (W - iw) / 2, H - ih, iw, ih);
    const d = oc.getImageData(0, 0, W, H).data, cell = W < 400 ? 6 : 7; dots = [];
    for (let y = cell / 2; y < H; y += cell) for (let x = cell / 2; x < W; x += cell) {
      const i = ((y | 0) * W + (x | 0)) * 4; if (d[i + 3] < 140) continue;
      const L = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      dots.push({ x, y, s: (cell / 2) * Math.max(.12, Math.pow(L, .75)), r: Math.random(), dx: (Math.random() - .5) * 260, dy: (Math.random() - .5) * 260 });
    }
  };
  const draw = () => {
    if (!c) return; c.clearRect(0, 0, W, H); c.globalAlpha = st.a; c.fillStyle = claro() ? '#3C096C' : '#C7B2EA';
    for (const p of dots) {
      const k = Math.min(1, Math.max(0, st.t * 1.3 - p.r * .3)), ke = 1 - Math.pow(1 - k, 3);
      c.beginPath(); c.arc(p.x + p.dx * (1 - ke), p.y + p.dy * (1 - ke), p.s * (.3 + .7 * ke), 0, 6.283); c.fill();
    }
  };
  const ready = img.complete ? Promise.resolve() : new Promise(r => img.onload = r);
  ready.then(prep);
  addEventListener('resize', () => { prep(); draw(); });
  return { st, play: () => ready.then(() => {}) && gsap.timeline()
    .to(st, { t: 1, duration: 1.3, ease: 'power2.out', onUpdate: draw })
    .to(img, { opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: E_IO }, '-=.35')
    .to(st, { a: 0, duration: .8, ease: 'power1.out', onUpdate: draw }, '<.35') };
}

function heroIntro(ret) {
  const h1 = $('.hero h1');
  const tl = gsap.timeline();
  if (reduz) return tl;
  const sp = SplitText.create(h1, { type: 'lines', mask: 'lines', autoSplit: true });
  tl.from('.hero__eb', { opacity: 0, x: -20, duration: .8, ease: E_OUT })
    .from(sp.lines, { yPercent: 115, duration: 1.2, stagger: .09, ease: E_OUT }, '<.05')
    .from('#heroTri', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: E_IO }, '<.1')
    .add(ret.play(), '<.25')
    .from('.hero [data-sobe]', { y: 24, opacity: 0, duration: .9, stagger: .1, ease: E_OUT }, '<.35')
    .from('#heroEtq', { scale: .5, rotate: -16, opacity: 0, duration: .8, ease: 'back.out(2.2)' }, '-=.5')
    .from('.hero__rolar,.hero__grade', { opacity: 0, duration: .8 }, '<');
  return tl;
}

/* ---------- HERO: scroll · o triângulo IJ vira o portal para o próximo capítulo ---------- */
function heroScroll() {
  if (reduz) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=110%', pin: true, scrub: .8, anticipatePin: 1 } });
    tl.to('.hero__eb,.hero h1,.hero [data-sobe]', { y: -70, opacity: 0, stagger: .03, duration: .35, ease: 'power2.in' }, 0)
      .to('#heroEtq', { x: 120, rotate: 8, opacity: 0, duration: .3 }, .05)
      .to('#heroFoto', { yPercent: 8, scale: .9, opacity: 0, duration: .45, ease: 'power2.in' }, .15)
      .to('.hero__grade,.hero__rolar', { opacity: 0, duration: .2 }, 0)
      .to('#heroTri', { scale: 34, transformOrigin: '21.9% 75.5%', duration: 1, ease: 'power3.in' }, .1);
  });
  mm.add('(max-width: 760px)', () => {
    gsap.to('#heroFoto', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero__vis', start: 'top 60%', end: 'bottom top', scrub: true } });
    gsap.to('#heroTri', { scale: 1.25, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.hero__vis', start: 'top 60%', end: 'bottom top', scrub: true } });
  });
}

/* ---------- contadores ---------- */
const fmt = (v, d) => v.toLocaleString(document.documentElement.lang || 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
function conta(el) {
  const alvo = +el.dataset.conta, pre = el.dataset.pre || '', suf = el.dataset.suf || '', d = (el.dataset.conta.split('.')[1] || '').length, o = { v: 0 };
  el.textContent = pre + fmt(0, d) + suf;
  gsap.to(o, { v: alvo, duration: 1.7, ease: 'power3.out', overwrite: 'auto', onUpdate: () => el.textContent = pre + fmt(d ? o.v : Math.round(o.v), d) + suf });
}
function contadores() {
  $$('[data-conta]:not(.cs [data-conta])').forEach(el => {
    if (reduz) return;
    el.textContent = (el.dataset.pre || '') + '0' + (el.dataset.suf || '');
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => conta(el) });
  });
}

/* ---------- marquee com velocidade da rolagem ---------- */
function marquee() {
  if (reduz) return;
  const tr = $('#marq'); const tw = gsap.to(tr, { xPercent: -50, duration: 36, ease: 'none', repeat: -1 });
  ScrollTrigger.create({ trigger: '.marq', start: 'top bottom', end: 'bottom top', onUpdate: s => {
    const v = gsap.utils.clamp(-6, 6, s.getVelocity() / 300); gsap.to(tw, { timeScale: (s.direction) * (1 + Math.abs(v)), duration: .4, overwrite: true });
  }});
}

/* ---------- trajetória: pin com um capítulo por etapa (hoje cinco, de 2008 a Agora) ---------- */
function trajetoria() {
  const caps = $$('.traj__cap'), cartas = $$('.carta'), barras = $$('.traj__barra i'), N = caps.length;
  const rots = [-3, 2.5, -1.5, 3, -2];
  cartas.forEach((c, i) => gsap.set(c, { rotate: rots[i], x: i * 10, y: i * 8, scale: 1 - i * .03 }));
  if (reduz) { gsap.set(barras, { scaleX: 1 }); return; }
  // 80% de rolagem por capítulo, o mesmo passo de quando eram quatro (320%)
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.traj', start: 'top top', end: '+=' + (80 * N) + '%', pin: '.traj__pin', scrub: .7 } });
  tl.to(barras[0], { scaleX: 1, duration: 1, ease: 'none' }, 0);
  for (let i = 1; i < N; i++) {
    const t = i * 1;
    tl.to('#anoCol', { yPercent: -100 / N * i, duration: .6, ease: 'power3.inOut' }, t - .5)
      .to(caps[i - 1], { autoAlpha: 0, y: -18, duration: .3 }, t - .5)
      .fromTo(caps[i], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .35 }, t - .2)
      .to(cartas[i - 1], { xPercent: 30, y: () => -innerHeight * 1.15, rotate: 14, duration: .7, ease: 'power3.in' }, t - .6)
      .to(cartas[i], { x: 0, y: 0, scale: 1, rotate: rots[i] * .4, duration: .6, ease: 'power3.out' }, t - .25);
    for (let j = i + 1; j < N; j++) tl.to(cartas[j], { x: (j - i) * 10, y: (j - i) * 8, scale: 1 - (j - i) * .03, duration: .5 }, t - .25);
    tl.to(barras[i], { scaleX: 1, duration: 1, ease: 'none' }, t);
  }
}

/* ---------- territórios: a lista acende conforme o capítulo passa pelo centro ---------- */
function territorios() {
  if (reduz) { $$('.terr__item').forEach(i => i.classList.add('ativo')); return; }
  $$('.terr__item').forEach(it => {
    ScrollTrigger.create({ trigger: it, start: 'top 62%', end: 'bottom 38%', toggleClass: 'ativo' });
  });
}

/* ---------- cases: um capítulo fixado por case, revelação em círculo (forma curva), cada marca com seu movimento ---------- */
function cases() {
  const cs = $$('.cs'), dots = $$('.cs__dots i'), N = cs.length;
  // posiciona os pontos que orbitam a logo da WolfLife
  $$('.orbita').forEach((o, k) => { const it = $$('i', o), n = it.length;
    it.forEach((d, i) => { const a = i / n * Math.PI * 2 + k, sz = [14, 9, 18, 8, 12, 16, 10, 13][i % 8];
      d.style.left = (50 + 49 * Math.cos(a)) + '%'; d.style.top = (50 + 49 * Math.sin(a)) + '%'; d.style.width = d.style.height = sz + 'px'; }); });
  let atual = -1;
  const ativa = i => { if (i === atual) return; atual = i;
    cs.forEach((c, k) => c.classList.toggle('ativo', k === i)); dots.forEach((d, k) => d.classList.toggle('on', k === i));
    $$('[data-conta]', cs[i]).forEach(conta); };
  if (reduz) { cs.forEach(c => { c.classList.add('ativo'); }); return; }
  $$('.cs [data-conta]').forEach(el => el.textContent = (el.dataset.pre || '') + '0' + (el.dataset.suf || ''));
  const mob = () => innerWidth < 761;
  // 1,4 tela de rolagem por passagem de case (eram 4,2 telas para três passagens)
  const T = 1.6, tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#casesPin', start: 'top top', end: () => '+=' + (innerHeight * 1.4 * (N - 1)), pin: true, scrub: .7, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: s => ativa(Math.max(0, Math.min(N - 1, Math.floor((s.progress * (T * (N - 1) + .6) + .5) / T)))) } });
  tl.set({}, {}, T * (N - 1) + .6);
  cs.forEach((c, k) => {
    if (k === 0) return;
    const s0 = T * k - 1.0, ant = cs[k - 1];
    const ponto = mob() ? '50% 22%' : '74% 52%';
    tl.fromTo(c, { clipPath: `circle(0% at ${ponto})` }, { clipPath: `circle(145% at ${ponto})`, duration: 1, ease: 'power2.inOut' }, s0)
      .fromTo($('.cs__vis', c), { scale: .55, rotate: -14, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: .8, ease: 'back.out(1.3)' }, s0 + .3)
      .fromTo($$('.cs__txt > *', c), { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .08, ease: 'power3.out' }, s0 + .4)
      .to($('.cs__in', ant), { scale: .93, opacity: .35, duration: 1, ease: 'power2.in' }, s0);
  });
  // clique num ponto lateral: rola até o case dele já revelado por inteiro
  const st = tl.scrollTrigger, dur = T * (N - 1) + .6;
  dots.forEach((d, k) => d.addEventListener('click', () => {
    const y = st.start + (st.end - st.start) * Math.min(1, (T * k + (k ? .05 : 0)) / dur);
    lenis ? lenis.scrollTo(Math.round(y), { duration: 1.2 }) : window.scrollTo({ top: Math.round(y), behavior: 'smooth' });
  }));
  // Vellonor: o palco 3D acompanha o mouse de leve (só no computador)
  const vel = $('.cs--vel'), palco = $('[data-vel-palco]');
  if (vel && palco && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf = 0, mx = 0, my = 0;
    const aplica = () => { raf = 0; palco.style.setProperty('--mx', mx.toFixed(3)); palco.style.setProperty('--my', my.toFixed(3)); };
    vel.addEventListener('pointermove', e => { if (!desk()) return; const r = vel.getBoundingClientRect();
      mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
      if (!raf) raf = requestAnimationFrame(aplica); });
    vel.addEventListener('pointerleave', () => { mx = my = 0; if (!raf) raf = requestAnimationFrame(aplica); });
  }
  ativa(0);
}

/* ---------- tese: palavra por palavra ---------- */
function tese() {
  const el = $('#teseT');
  const sp = SplitText.create(el, { type: 'words', wordsClass: 'w' });
  if (reduz) return;
  gsap.from('.tese__tri', { yPercent: 30, rotate: -12, ease: 'none', scrollTrigger: { trigger: '.tese', start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: el, start: 'top 75%', end: 'bottom 45%', scrub: true, onUpdate: s => {
    const n = Math.round(s.progress * sp.words.length); sp.words.forEach((w, i) => w.classList.toggle('on', i < n));
  }});
}

/* ---------- portas: o recorte colorido sobe do fundo do cartão; doodles e etiqueta entram com mola ---------- */
function portas() {
  if (reduz) return;
  $$('[data-arte]').forEach(a => {
    const porta = a.closest('.porta');
    gsap.fromTo(a, { yPercent: 14 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: porta, start: 'top 95%', end: 'top 30%', scrub: .6 } });
    gsap.from($('.etq', a), { scale: 0, rotate: -30, duration: .9, ease: 'back.out(2)', scrollTrigger: { trigger: porta, start: 'top 60%', once: true } });
    gsap.from($$('.dd', a), { opacity: 0, duration: .8, stagger: .15, scrollTrigger: { trigger: porta, start: 'top 60%', once: true } });
  });
}

/* ---------- ideias: carrossel fixado. Foco central (escala e opacidade), parallax interno, contador, progresso e setas ---------- */
function ideias() {
  const tr = $('#trilho'), arts = $$('.art', tr), n = arts.length - 1, cur = $('#icur'), tot = $('#itot'), prog = $('#iprog');
  tot.textContent = String(n).padStart(2, '0');
  const set = i => cur.textContent = String(Math.max(1, Math.min(n, i))).padStart(2, '0');
  if (reduz) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const dist = () => tr.scrollWidth - innerWidth + parseFloat(getComputedStyle(tr).paddingLeft);
    let st;
    const tw = gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.ideias', start: 'top top', end: () => '+=' + dist(), pin: '.ideias__pin', scrub: .8, invalidateOnRefresh: true,
      onUpdate: s => { st = s; const x = gsap.getProperty(tr, 'x'), vw = innerWidth;
        arts.forEach(a => { const c = a.offsetLeft + a.offsetWidth / 2 + x, d = Math.min(1, Math.abs(c - vw / 2) / (vw * .5)), f = 1 - d;
          gsap.set(a, { scale: .88 + .12 * f, transformOrigin: '50% 100%' }); const ai = $('.art__img', a); if (ai) gsap.set(ai, { opacity: .5 + .5 * f });
          const im = $('.art__img img', a); if (im) gsap.set(im, { x: (c - vw / 2) * -.1 }); });
        gsap.set(prog, { scaleX: s.progress }); set(Math.round(s.progress * (n - 1)) + 1); } } });
    $$('.art__img', tr).forEach(im => gsap.from(im, { clipPath: 'inset(0 0 0 100%)', duration: 1.1, ease: E_IO, scrollTrigger: { trigger: im, containerAnimation: tw, start: 'left 98%', once: true } }));
    const ir = k => { if (!st) return; const a = arts[Math.max(0, Math.min(n, k))], alvoX = Math.max(0, Math.min(dist(), a.offsetLeft + a.offsetWidth / 2 - innerWidth / 2));
      const y = st.start + (alvoX / dist()) * (st.end - st.start); lenis ? lenis.scrollTo(y, { duration: 1.4, easing: t => 1 - Math.pow(1 - t, 4) }) : scrollTo(0, y); };
    const atual = () => Math.max(0, Math.min(n - 1, Math.round((st ? st.progress : 0) * (n - 1))));
    const prev = () => ir(atual() - 1), next = () => ir(atual() + 1);
    $('#iprev').onclick = prev; $('#inext').onclick = next;
    return () => { $('#iprev').onclick = $('#inext').onclick = null; };
  });
  mm.add('(max-width: 760px)', () => {
    const f = () => { const p = tr.scrollLeft / Math.max(1, tr.scrollWidth - tr.clientWidth); gsap.set(prog, { scaleX: p }); set(Math.round(p * (n - 1)) + 1); };
    tr.addEventListener('scroll', f, { passive: true }); f();
    return () => tr.removeEventListener('scroll', f);
  });
}

/* ---------- contato: botão magnético + assinatura ---------- */
function contato() {
  if (reduz) { gsap.set('.contato__sticker', { rotate: 4 }); return; }
  $$('[data-magnetico]').forEach(b => {
    const qx = gsap.quickTo(b, 'x', { duration: .5, ease: 'elastic.out(1,.4)' }), qy = gsap.quickTo(b, 'y', { duration: .5, ease: 'elastic.out(1,.4)' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .3); qy((e.clientY - r.top - r.height / 2) * .4); });
    b.addEventListener('pointerleave', () => { qx(0); qy(0); });
  });
  gsap.fromTo('.contato__sticker', { y: 90, rotate: 16, opacity: 0 }, { y: 0, rotate: 4, opacity: 1, duration: 1.3, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.contato__topo', start: 'top 80%', once: true } });
  gsap.from('.contato__sticker img', { scale: .8, duration: 1.3, ease: E_OUT, scrollTrigger: { trigger: '.contato__topo', start: 'top 80%', once: true } });
  const sp = SplitText.create('#assin', { type: 'chars', mask: 'chars' });
  gsap.from(sp.chars, { yPercent: 110, duration: 1, stagger: .035, ease: E_OUT, scrollTrigger: { trigger: '#assin', start: 'top 92%', once: true } });
  gsap.from('.rodape__arco', { yPercent: 25, ease: 'none', scrollTrigger: { trigger: '.rodape', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

/* ---------- eventos: colagem girada, desvira ao passar o mouse ---------- */
function eventos() {
  const evs = $$('.ev'), rot = [-2, 1.6, -1.2, 2.2], dy = [0, 30, 0, 22];
  evs.forEach((e, i) => gsap.set(e, { rotate: rot[i], y: dy[i] }));
  if (reduz) return;
  gsap.set(evs, { opacity: 0, y: i => dy[i] + 80, rotate: 0 });
  ScrollTrigger.batch(evs, { start: 'top 90%', once: true, onEnter: b => b.forEach(e => { const i = evs.indexOf(e);
    gsap.to(e, { opacity: 1, y: dy[i], rotate: rot[i], duration: 1.2, delay: i * .1, ease: 'back.out(1.3)' }); }) });
  evs.forEach((e, i) => { e.addEventListener('pointerenter', () => gsap.to(e, { rotate: 0, scale: 1.03, duration: .6, ease: E_OUT, overwrite: 'auto' }));
    e.addEventListener('pointerleave', () => gsap.to(e, { rotate: rot[i], scale: 1, duration: .6, ease: E_OUT, overwrite: 'auto' })); });
}

/* ---------- campo de sinal: partículas vivas atrás da foto, nunca atrás do texto ---------- */
function campo() {
  const cv = $('#campo'); if (reduz || !desk()) { cv.remove(); return; }
  const c = cv.getContext('2d'); let W, H, P = [], vivo = true, mx = -999, my = -999;
  const prep = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W; cv.height = H;
    P = Array.from({ length: 170 }, () => ({ x: W * (.45 + Math.random() * .55), y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: -.1 - Math.random() * .35, s: Math.random() * 1.8 + .6, a: Math.random() * .5 + .25 })); };
  prep(); addEventListener('resize', prep);
  $('.hero').addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onToggle: s => vivo = s.isActive });
  gsap.ticker.add(() => { if (!vivo) return; c.clearRect(0, 0, W, H);
    for (const p of P) { const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 16000) { const f = (16000 - d2) / 16000 * 1.6; p.x += dx / Math.sqrt(d2 + 1) * f; p.y += dy / Math.sqrt(d2 + 1) * f; }
      p.x += p.vx; p.y += p.vy; if (p.y < -5) { p.y = H + 5; p.x = W * (.45 + Math.random() * .55); }
      c.globalAlpha = p.a; c.fillStyle = claro() ? '#3C096C' : '#C7B2EA'; c.fillRect(p.x, p.y, p.s, p.s); }
    c.globalAlpha = 1; });
}

/* ---------- assinatura do rodapé ocupa a largura exata ---------- */
function ajustaAssinatura() {
  const el = $('#assin'); el.style.fontSize = '100px';
  const alvo = el.parentElement.clientWidth - parseFloat(getComputedStyle(el.parentElement).paddingLeft) * 2;
  el.style.fontSize = (100 * alvo / el.scrollWidth * .995) + 'px';
}
ajustaAssinatura(); document.fonts.ready.then(ajustaAssinatura); addEventListener('resize', ajustaAssinatura);

/* ---------- ordem de arranque ---------- */
const ret = reticula();
heroScroll(); campo(); revelacoes(); contadores(); marquee(); trajetoria(); territorios(); cases(); tese(); portas(); ideias(); eventos(); contato();
ScrollTrigger.sort();
if (reduz) { document.documentElement.classList.add('reduz'); $$('[data-sobe]').forEach(e => e.style.opacity = 1); }
gsap.set('.hero__txt', { autoAlpha: reduz ? 1 : 0 });
preloader().then(() => {
  gsap.set('.hero__txt', { autoAlpha: 1 });
  heroIntro(ret);
  lenis && lenis.start();
  ScrollTrigger.refresh();
});
window.__proto = { lenis, ScrollTrigger };
})();

/* ---------- aparência: alterna claro/escuro e lembra a escolha (localStorage "theme") ---------- */
(() => {
  const botoes = [...document.querySelectorAll('[data-tema]')];
  const sync = () => {
    const t = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    botoes.forEach(b => {
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      const rot = t === 'dark' ? b.dataset.paraClaro : b.dataset.paraEscuro;
      b.setAttribute('aria-label', rot); b.setAttribute('title', rot);
    });
  };
  botoes.forEach(b => b.addEventListener('click', () => {
    const atual = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const novo = atual === 'light' ? 'dark' : 'light';
    if (window.__setTheme) window.__setTheme(novo, true);
    else { document.documentElement.setAttribute('data-theme', novo); try { localStorage.setItem('theme', novo); } catch (e) {} }
    sync();
  }));
  addEventListener('ij:theme', sync);
  sync();
})();

/* ---------- formulário de contato: envio real via Web3Forms, mensagens no idioma da página ---------- */
(() => {
  const form = document.getElementById('form-contato');
  if (!form) return;
  const btn = form.querySelector('button[type="submit"]');
  const note = form.querySelector('.form__nota');
  const d = form.dataset;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.subject = `[Site] ${data.assunto || 'Contato'} · ${data.nome || ''}`;
    data.from_name = 'Site Ibson Junior';
    const rotulo = btn.innerHTML;
    btn.setAttribute('disabled', 'true'); btn.textContent = d.sending;
    note.classList.remove('ok', 'erro'); note.textContent = d.sendingNote;
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'falha');
      form.reset(); btn.textContent = d.sent; note.classList.add('ok'); note.textContent = d.success;
      window.dispatchEvent(new CustomEvent('ij:lead'));
    } catch (err) {
      btn.removeAttribute('disabled'); btn.innerHTML = rotulo; note.classList.add('erro');
      note.textContent = `${d.fail} ${d.email}.`;
    }
  });
})();
