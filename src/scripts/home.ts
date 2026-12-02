// Interações da home v4: carrosséis (scroll-snap nativo + setas + arrasto com
// mouse + progresso) e contadores grandes. Sem dependências.
//
// Acessibilidade: o trilho de cada carrossel é focável e rola com as setas do
// teclado (comportamento nativo de overflow); os cartões dentro dele são links e
// entram na tela ao receber foco. Sem JS, o trilho continua rolável e tudo aparece.
// Sob prefers-reduced-motion os contadores não animam e a rolagem não é suave.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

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
    // Avança quantos cartões couberem inteiros (pelo menos 1).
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
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(sync);
  }, { passive: true });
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
      // Solta: volta o snap e encaixa no cartão mais próximo.
      const s = step() / Math.max(1, Math.floor(track.clientWidth / (step() || 1)));
      const target = Math.round(track.scrollLeft / s) * s;
      track.classList.remove("is-drag");
      track.scrollTo({ left: target, behavior });
    }
  };
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
  // Um arrasto não pode virar clique no link do cartão.
  track.addEventListener("click", (e) => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);
  track.addEventListener("dragstart", (e) => e.preventDefault());
});

/* ---------------- Contadores ---------------- */
// Lê o valor final do próprio texto (o HTML já traz o número real, para crawler e
// sem JS), conta de 0 até ele ao entrar na tela e, no fim, restaura o texto
// ORIGINAL (prova de credibilidade nunca para num valor intermediário).
if (!reduce) {
  const langTag = document.documentElement.lang || "pt-BR";
  const enStyle = langTag.toLowerCase().startsWith("en");
  const fmt = (v: number, dec: number) =>
    v.toLocaleString(langTag, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: false });
  const run = (el: HTMLElement) => {
    const raw = el.textContent || "";
    const m = raw.match(/^(\D*)(\d[\d.,]*)([\s\S]*)$/);
    if (!m) return;
    const [, pre, numStr, suf] = m;
    const target = enStyle ? parseFloat(numStr.replace(/,/g, "")) : parseFloat(numStr.replace(/\./g, "").replace(",", "."));
    if (!isFinite(target) || target <= 0) return;
    const dec = (numStr.split(enStyle ? "." : ",")[1] || "").length;
    const dur = 1900;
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
  };
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      run(e.target as HTMLElement);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll<HTMLElement>("[data-hx-count]").forEach((el) => {
    // Anos (ex.: 2025) não contam: só aparecem.
    if (/^\s*\d{4}\s*$/.test(el.textContent || "")) return;
    io.observe(el);
  });
}
