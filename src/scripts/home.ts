// Interações da home v5 ("Revista de autor"). Sem dependências: scroll nativo,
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
const entering = [...document.querySelectorAll<HTMLElement>("[data-rise], [data-mask]")];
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

/* ---------------- Tese fixa ---------------- */
const tese = document.querySelector<HTMLElement>("[data-ht]");
if (tese) {
  const frases = [...tese.querySelectorAll<HTMLElement>("[data-ht-f]")];
  const dots = [...tese.querySelectorAll<HTMLElement>(".ht-dots li")];
  let on = -1;
  const set = (i: number) => {
    if (i === on) return;
    on = i;
    frases.forEach((f, k) => {
      f.classList.toggle("is-on", k === i);
      f.classList.toggle("is-past", k < i);
    });
    dots.forEach((d, k) => d.classList.toggle("is-on", k <= i));
  };
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = tese.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    const p = span > 0 ? Math.min(0.999, Math.max(0, -r.top / span)) : 0;
    set(Math.floor(p * frases.length));
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  const mode = () => {
    const pin = desktop.matches && !reduce;
    tese.classList.toggle("ht-pin", pin);
    if (pin) {
      window.addEventListener("scroll", onScroll, { passive: true });
      update();
    } else {
      window.removeEventListener("scroll", onScroll);
      frases.forEach((f) => f.classList.remove("is-on", "is-past"));
    }
  };
  mode();
  desktop.addEventListener("change", mode);
}

/* ---------------- Cases: troca de cena ---------------- */
const story = document.querySelector<HTMLElement>("[data-hk]");
if (story) {
  const scenes = [...story.querySelectorAll<HTMLElement>("[data-hk-scene]")];
  const steps = [...story.querySelectorAll<HTMLElement>("[data-hk-step]")];
  let cur = -1;
  const show = (i: number) => {
    if (i === cur) return;
    cur = i;
    scenes.forEach((s, k) => s.classList.toggle("is-on", k === i));
    steps.forEach((s, k) => s.classList.toggle("is-on", k === i));
    // Os números da cena ativa contam ao entrar em escala.
    scenes[i]?.querySelectorAll<HTMLElement>("[data-hx-count]").forEach((el) => setTimeout(() => runCount(el), 450));
  };
  let sio: IntersectionObserver | null = null;
  const mode = () => {
    const pin = desktop.matches && !reduce;
    story.classList.toggle("hk-pin", pin);
    sio?.disconnect();
    if (pin) {
      cur = -1;
      show(0);
      sio = new IntersectionObserver((ents) => ents.forEach((e) => {
        if (e.isIntersecting) show(steps.indexOf(e.target as HTMLElement));
      }), { rootMargin: "-48% 0px -48% 0px" });
      steps.forEach((s) => sio!.observe(s));
    } else {
      scenes.forEach((s) => s.classList.add("is-on"));
    }
  };
  mode();
  desktop.addEventListener("change", mode);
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

/* ---------------- Depoimentos ---------------- */
document.querySelectorAll<HTMLElement>("[data-hd]").forEach((hd) => {
  const items = [...hd.querySelectorAll<HTMLElement>("[data-hd-item]")];
  const idx = hd.querySelector<HTMLElement>("[data-hd-i]");
  const list = hd.querySelector<HTMLElement>("[data-hd-list]");
  // Com movimento reduzido fica a faixa rolável com todas as citações visíveis.
  if (items.length < 2 || reduce) return;
  root.classList.add("hd-js");
  let i = 0;
  const go = (n: number) => {
    i = (n + items.length) % items.length;
    items.forEach((it, k) => it.classList.toggle("is-on", k === i));
    if (idx) idx.textContent = String(i + 1).padStart(2, "0");
  };
  hd.querySelector("[data-hd-prev]")?.addEventListener("click", () => go(i - 1));
  hd.querySelector("[data-hd-next]")?.addEventListener("click", () => go(i + 1));
  list?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
  });
  go(0);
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
