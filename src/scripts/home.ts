// Interações da home v6 ("Interface de comando"). Sem dependências: scroll nativo,
// sticky nativo e IntersectionObserver. Só anima transform, opacity e clip-path.
//
// - Entradas: [data-rise] (sobe e aparece) e [data-mask] (revelação por máscara).
// - Tese fixa: frases trocam no lugar conforme a rolagem.
// - Cases: painel fixo troca de cena conforme o texto corre; contadores da cena.
// - Linha do tempo: botões com aria-expanded, setas do teclado.
// - Depoimentos: uma citação por vez, anterior/próximo e setas do teclado.
// - Carrosséis: scroll-snap + setas + arrasto + barra de progresso.
// - Contadores: contam do zero ao valor real (o HTML já traz o número final).
//
// Acessibilidade: sob prefers-reduced-motion nada fica escondido, não há modo fixo
// e os contadores não animam. Sem JS, tudo é legível (o CSS só esconde algo
// quando html.hz-ready existe).
const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
const desktop = window.matchMedia("(min-width: 1024px)");

/* ---------------- Entradas ---------------- */
const entering = [...document.querySelectorAll<HTMLElement>("[data-rise], [data-mask], .hud-bar")];
if (!reduce && "IntersectionObserver" in window) {
  root.classList.add("hz-ready");
  // O que já está na tela ao carregar entra logo, sem esperar rolagem.
  // [data-mask] começa recortado (área visível zero), então o observador olha
  // para o elemento pai, que tem caixa real.
  const watch = new Map<Element, HTMLElement[]>();
  entering.forEach((el) => {
    const t = el.hasAttribute("data-mask") && el.parentElement ? el.parentElement : el;
    watch.set(t, [...(watch.get(t) || []), el]);
  });
  const io = new IntersectionObserver(
    (ents) => ents.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      (watch.get(e.target) || []).forEach((el) => el.classList.add("is-in"));
    }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0 }
  );
  watch.forEach((_, t) => io.observe(t));
  window.addEventListener("beforeprint", () => entering.forEach((el) => el.classList.add("is-in")));
}

/* ---------------- Contadores ---------------- */
const langTag = root.lang || "pt-BR";
const enStyle = langTag.toLowerCase().startsWith("en");
const fmt = (v: number, dec: number) =>
  v.toLocaleString(langTag, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: false });
const counted = new WeakSet<HTMLElement>();
function runCount(el: HTMLElement) {
  if (reduce || counted.has(el)) return;
  const raw = el.textContent || "";
  if (/^\s*\d{4}\s*$/.test(raw)) return; // anos não contam
  const m = raw.match(/^(\D*)(\d[\d.,]*)([\s\S]*)$/);
  if (!m) return;
  const [, pre, numStr, suf] = m;
  const target = enStyle ? parseFloat(numStr.replace(/,/g, "")) : parseFloat(numStr.replace(/\./g, "").replace(",", "."));
  if (!isFinite(target) || target <= 0) return;
  counted.add(el);
  const dec = (numStr.split(enStyle ? "." : ",")[1] || "").length;
  const dur = window.innerWidth < 760 ? 1200 : 1800;
  let t0 = 0;
  const tick = (ts: number) => {
    if (!t0) t0 = ts;
    const k = Math.min(1, (ts - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 4);
    if (k < 1) {
      el.textContent = pre + fmt(target * eased, dec) + suf;
      requestAnimationFrame(tick);
    } else el.textContent = raw;
  };
  requestAnimationFrame(tick);
}
if (!reduce) {
  const cio = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    // Contadores das cenas fixas de Cases disparam na troca de cena.
    if (el.closest(".hk-pin")) return;
    cio.unobserve(el);
    runCount(el);
  }), { threshold: 0.5 });
  document.querySelectorAll<HTMLElement>("[data-hx-count]").forEach((el) => cio.observe(el));
}

/* ---------------- Leitura por rolagem (Tese e Cases) ----------------
   Nada troca por tempo. Cada etapa ocupa uma distância de rolagem proporcional
   às suas palavras: 90vh + 1,2vh por palavra. A etapa entra logo que sua faixa
   começa (cerca de 0,9 s de transição) e fica parada, inteira, pelo resto da
   faixa (zona de descanso) até a próxima começar. */
const words = (el: Element) => (el.textContent || "").trim().split(/\s+/).filter(Boolean).length;
const stepVh = (el: Element) => 90 + 1.2 * words(el);
const vh = () => window.innerHeight / 100;
const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
// Indicador: botões numerados (aria-label só com o número) que rolam até a etapa.
function buildNav(host: HTMLElement | null, n: number, go: (i: number) => void) {
  if (!host) return [] as HTMLButtonElement[];
  host.textContent = "";
  return Array.from({ length: n }, (_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", String(i + 1));
    b.innerHTML = `<b aria-hidden="true">${String(i + 1).padStart(2, "0")}</b><span aria-hidden="true"><i></i></span>`;
    b.addEventListener("click", () => go(i));
    host.appendChild(b);
    return b;
  });
}
function paintNav(btns: HTMLButtonElement[], i: number, local: number) {
  btns.forEach((b, k) => {
    b.classList.toggle("is-on", k === i);
    if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    (b.querySelector("i") as HTMLElement).style.setProperty("--p", String(k < i ? 1 : k === i ? Math.max(0.04, local) : 0));
  });
}

/* Tese fixa */
const tese = document.querySelector<HTMLElement>("[data-ht]");
if (tese) {
  const frases = [...tese.querySelectorAll<HTMLElement>("[data-ht-f]")];
  const meter = tese.querySelector<HTMLElement>("[data-ht-meter]");
  const navHost = tese.querySelector<HTMLElement>("[data-ht-nav]");
  let dist: number[] = [], starts: number[] = [], total = 0, on = -1;
  let btns: HTMLButtonElement[] = [];
  const measure = () => {
    dist = frases.map((f) => stepVh(f) * vh());
    starts = dist.map((_, i) => dist.slice(0, i).reduce((a, b) => a + b, 0));
    total = dist.reduce((a, b) => a + b, 0);
    tese.style.height = `${total + window.innerHeight}px`;
  };
  const set = (i: number) => {
    if (i === on) return;
    on = i;
    frases.forEach((f, k) => { f.classList.toggle("is-on", k === i); f.classList.toggle("is-past", k < i); });
  };
  let raf = 0;
  const update = () => {
    raf = 0;
    const y = Math.min(total - 1, Math.max(0, -tese.getBoundingClientRect().top));
    let i = 0;
    while (i < starts.length - 1 && y >= starts[i + 1]) i++;
    set(i);
    paintNav(btns, i, (y - starts[i]) / dist[i]);
    if (meter) meter.style.transform = `scaleX(${y / total})`;
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  const go = (i: number) => window.scrollTo({ top: absTop(tese) + starts[i] + 2, behavior });
  const mode = () => {
    const pin = desktop.matches && !reduce;
    tese.classList.toggle("ht-pin", pin);
    window.removeEventListener("scroll", onScroll);
    if (pin) {
      measure();
      btns = buildNav(navHost, frases.length, go);
      window.addEventListener("scroll", onScroll, { passive: true });
      on = -1;
      update();
    } else {
      tese.style.height = "";
      if (navHost) navHost.textContent = "";
      btns = [];
      frases.forEach((f) => f.classList.remove("is-on", "is-past"));
    }
  };
  mode();
  desktop.addEventListener("change", mode);
  window.addEventListener("resize", () => { if (tese.classList.contains("ht-pin")) { measure(); update(); } });
}

/* Cases: troca de cena pela rolagem */
const story = document.querySelector<HTMLElement>("[data-hk]");
if (story) {
  const scenes = [...story.querySelectorAll<HTMLElement>("[data-hk-scene]")];
  const steps = [...story.querySelectorAll<HTMLElement>("[data-hk-step]")];
  const navHost = story.querySelector<HTMLElement>("[data-hk-nav]");
  let btns: HTMLButtonElement[] = [];
  let cur = -1;
  const show = (i: number) => {
    if (i === cur) return;
    cur = i;
    scenes.forEach((s, k) => s.classList.toggle("is-on", k === i));
    steps.forEach((s, k) => s.classList.toggle("is-on", k === i));
    scenes[i]?.querySelectorAll<HTMLElement>("[data-hx-count]").forEach((el) => setTimeout(() => runCount(el), 450));
    scenes[i]?.querySelectorAll<HTMLElement>(".hud-bar").forEach((el) => el.classList.add("is-in"));
  };
  const measure = () => {
    steps.forEach((s) => {
      // Ponto de parada do texto: centrado se couber; se for mais alto que a
      // tela, para quando o fim do texto aparece.
      const h = (s.firstElementChild as HTMLElement).offsetHeight;
      const H = window.innerHeight;
      const park = h < H - 160 ? Math.max(110, (H - h) / 2) : H - h - 48;
      s.style.setProperty("--park", `${Math.round(park)}px`);
      s.style.minHeight = `${Math.max(stepVh(s) * vh(), h + 30 * vh())}px`;
    });
  };
  let raf = 0;
  const update = () => {
    raf = 0;
    const mid = window.innerHeight * 0.5;
    let i = 0;
    steps.forEach((s, k) => { if (s.getBoundingClientRect().top <= mid) i = k; });
    const r = steps[i].getBoundingClientRect();
    show(i);
    paintNav(btns, i, Math.min(1, Math.max(0, (mid - r.top) / r.height)));
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  const go = (i: number) => window.scrollTo({ top: absTop(steps[i]) - window.innerHeight * 0.5 + 4, behavior });
  const mode = () => {
    const pin = desktop.matches && !reduce;
    story.classList.toggle("hk-pin", pin);
    window.removeEventListener("scroll", onScroll);
    if (pin) {
      measure();
      btns = buildNav(navHost, steps.length, go);
      cur = -1;
      window.addEventListener("scroll", onScroll, { passive: true });
      update();
    } else {
      steps.forEach((s) => { s.style.minHeight = ""; s.style.removeProperty("--park"); });
      if (navHost) navHost.textContent = "";
      btns = [];
      scenes.forEach((s) => s.classList.add("is-on"));
    }
  };
  mode();
  desktop.addEventListener("change", mode);
  window.addEventListener("resize", () => { if (story.classList.contains("hk-pin")) { measure(); update(); } });
}

/* ---------------- Barra de progresso do topo (antes feita pelo motion.ts) ---------------- */
{
  const bar = document.getElementById("scrollbar");
  if (bar) {
    let t = 0;
    const upd = () => {
      t = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener("scroll", () => { if (!t) t = requestAnimationFrame(upd); }, { passive: true });
    upd();
  }
}

/* ---------------- Traço de circuito contínuo ---------------- */
const circuit = document.querySelector<HTMLElement>(".hz-circuit");
if (circuit && !reduce) {
  const fill = circuit.querySelector<HTMLElement>("i");
  const joints = [...document.querySelectorAll<HTMLElement>(".hz-joint")];
  let raf = 0;
  const draw = () => {
    raf = 0;
    const r = circuit.getBoundingClientRect();
    const head = window.innerHeight * 0.62;
    const p = Math.min(1, Math.max(0, (head - r.top) / r.height));
    fill?.style.setProperty("--draw", p.toFixed(4));
    joints.forEach((j) => j.classList.toggle("is-lit", j.getBoundingClientRect().top < head));
  };
  circuit.style.setProperty("--draw", "0");
  if (fill) fill.style.setProperty("--draw", "0");
  window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
  window.addEventListener("resize", draw);
  draw();
}

/* ---------------- Linha do tempo ---------------- */
document.querySelectorAll<HTMLElement>("[data-tl]").forEach((tl) => {
  const items = [...tl.querySelectorAll<HTMLElement>(".hc-i")];
  const btns = items.map((i) => i.querySelector<HTMLButtonElement>(".hc-b")!);
  tl.style.setProperty("--tl-n", String(items.length));
  root.classList.add("tl-js");
  const sel = (i: number, focus = false) => {
    items.forEach((it, k) => {
      it.classList.toggle("is-on", k === i);
      btns[k].setAttribute("aria-expanded", String(k === i));
    });
    if (focus) btns[i].focus();
  };
  btns.forEach((b, i) => {
    b.addEventListener("click", () => sel(i));
    b.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowDown") { e.preventDefault(); sel((i + 1) % btns.length, true); }
      else if (k === "ArrowLeft" || k === "ArrowUp") { e.preventDefault(); sel((i - 1 + btns.length) % btns.length, true); }
      else if (k === "Home") { e.preventDefault(); sel(0, true); }
      else if (k === "End") { e.preventDefault(); sel(btns.length - 1, true); }
    });
  });
  // No celular (lista) todos os painéis ficam abertos; aria-expanded reflete isso.
  const sync = () => {
    if (window.innerWidth < 900) btns.forEach((b) => b.setAttribute("aria-expanded", "true"));
    else sel(Math.max(0, items.findIndex((it) => it.classList.contains("is-on"))));
  };
  sync();
  window.addEventListener("resize", sync);
});

/* ---------------- Depoimentos ----------------
   Troca sozinha só com movimento permitido. Tempo de cada citação calculado pelo
   número de palavras: max(6000, palavras x 250 + 2500) ms. Pausa com o mouse em
   cima, com foco dentro, quando sai da tela ou a aba fica oculta. A barra mostra
   o tempo restante; as setas trocam na hora e reiniciam a contagem. */
document.querySelectorAll<HTMLElement>("[data-hd]").forEach((hd) => {
  const items = [...hd.querySelectorAll<HTMLElement>("[data-hd-item]")];
  const idx = hd.querySelector<HTMLElement>("[data-hd-i]");
  const list = hd.querySelector<HTMLElement>("[data-hd-list]");
  const bar = hd.querySelector<HTMLElement>("[data-hd-bar]");
  if (items.length < 2 || reduce) return;
  root.classList.add("hd-js");
  const dur = items.map((it) => Math.max(6000, words(it.querySelector("blockquote") || it) * 250 + 2500));
  let i = 0, elapsed = 0, last = 0, hover = false, focus = false, visible = false;
  const paused = () => hover || focus || !visible || document.hidden;
  // Troca automática não é anunciada pelo leitor de tela; a troca pelas setas é.
  const go = (n: number, manual = false) => {
    i = (n + items.length) % items.length;
    elapsed = 0;
    list?.setAttribute("aria-live", manual ? "polite" : "off");
    items.forEach((it, k) => it.classList.toggle("is-on", k === i));
    if (idx) idx.textContent = String(i + 1).padStart(2, "0");
  };
  const tick = (ts: number) => {
    const dt = last ? ts - last : 0;
    last = ts;
    if (!paused()) {
      elapsed += dt;
      if (elapsed >= dur[i]) go(i + 1);
    }
    hd.classList.toggle("is-paused", paused());
    if (bar) bar.style.transform = `scaleX(${Math.min(1, elapsed / dur[i])})`;
    requestAnimationFrame(tick);
  };
  hd.addEventListener("mouseenter", () => (hover = true));
  hd.addEventListener("mouseleave", () => (hover = false));
  hd.addEventListener("focusin", () => (focus = true));
  hd.addEventListener("focusout", (e) => { if (!hd.contains(e.relatedTarget as Node)) focus = false; });
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.35 }).observe(hd);
  hd.querySelector("[data-hd-prev]")?.addEventListener("click", () => go(i - 1, true));
  hd.querySelector("[data-hd-next]")?.addEventListener("click", () => go(i + 1, true));
  list?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1, true); }
  });
  go(0);
  requestAnimationFrame(tick);
});

/* ---------------- Carrosséis ---------------- */
document.querySelectorAll<HTMLElement>("[data-hx-car]").forEach((car) => {
  const track = car.querySelector<HTMLElement>("[data-hx-track]");
  if (!track) return;
  const prev = car.querySelector<HTMLElement>("[data-hx-prev]");
  const next = car.querySelector<HTMLElement>("[data-hx-next]");
  const bar = car.querySelector<HTMLElement>("[data-hx-bar]");
  const loop = car.hasAttribute("data-hx-loop");
  const step = () => {
    const first = track.children[0] as HTMLElement | undefined;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const w = first ? first.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
    return Math.max(1, Math.floor(track.clientWidth / w)) * w;
  };
  const max = () => track.scrollWidth - track.clientWidth;
  const sync = () => {
    const m = max();
    const x = track.scrollLeft;
    prev?.classList.toggle("is-off", x <= 4);
    if (!loop) next?.classList.toggle("is-off", x >= m - 4);
    car.classList.toggle("is-static", m <= 4);
    if (bar) {
      const vis = track.clientWidth / Math.max(track.scrollWidth, 1);
      const p = m > 0 ? x / m : 1;
      bar.style.transform = `scaleX(${Math.min(1, vis + (1 - vis) * p)})`;
    }
  };
  prev?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior }));
  next?.addEventListener("click", () => {
    if (loop && track.scrollLeft >= max() - 4) track.scrollTo({ left: 0, behavior });
    else track.scrollBy({ left: step(), behavior });
  });
  let raf = 0;
  track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
  window.addEventListener("resize", sync);
  sync();
  // Arrasto com mouse (no toque a rolagem nativa já resolve).
  let down = false, moved = false, sx = 0, sl = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sl = track.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add("is-drag"); }
    if (moved) track.scrollLeft = sl - dx;
  });
  const end = () => {
    if (!down) return;
    down = false;
    if (moved) {
      track.classList.remove("is-drag");
      const first = track.children[0] as HTMLElement | undefined;
      const s = first ? first.getBoundingClientRect().width : 1;
      track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior });
    }
  };
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
  track.addEventListener("click", (e) => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);
  track.addEventListener("dragstart", (e) => e.preventDefault());
});
