/* Carrossel horizontal da home v3 (posts do LinkedIn e recomendações).
   Rolagem nativa com scroll-snap (toque funciona sem JS). Este script só acrescenta:
   setas anterior/próximo, contador 01/08, barra de progresso, setas do teclado e
   arrastar com o mouse no desktop sem quebrar o clique dos cartões.
   Não usa GSAP nem ScrollTrigger: não interfere nos pins da home.
   Marcação esperada:
   [data-carrossel] > [data-trilho] > [data-item]...
   [data-ant] [data-prox] [data-cur] [data-prog] (opcionais, dentro do mesmo [data-carrossel]) */

const reduz = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n: number) => String(n).padStart(2, "0");

function iniciar(raiz: HTMLElement) {
  const trilho = raiz.querySelector<HTMLElement>("[data-trilho]");
  if (!trilho) return;
  const itens = [...trilho.querySelectorAll<HTMLElement>("[data-item]")];
  if (!itens.length) return;
  const ant = raiz.querySelector<HTMLButtonElement>("[data-ant]");
  const prox = raiz.querySelector<HTMLButtonElement>("[data-prox]");
  const cur = raiz.querySelector<HTMLElement>("[data-cur]");
  const prog = raiz.querySelector<HTMLElement>("[data-prog]");

  // Índice do primeiro cartão visível (pela borda esquerda do trilho).
  const atual = () => {
    const base = trilho.getBoundingClientRect().left + parseFloat(getComputedStyle(trilho).paddingLeft || "0");
    let melhor = 0, dist = Infinity;
    itens.forEach((el, i) => {
      const d = Math.abs(el.getBoundingClientRect().left - base);
      if (d < dist) { dist = d; melhor = i; }
    });
    return melhor;
  };
  const fim = () => trilho.scrollLeft >= trilho.scrollWidth - trilho.clientWidth - 2;

  const ir = (i: number) => {
    const alvo = itens[Math.max(0, Math.min(itens.length - 1, i))];
    const base = trilho.getBoundingClientRect().left + parseFloat(getComputedStyle(trilho).paddingLeft || "0");
    trilho.scrollBy({ left: alvo.getBoundingClientRect().left - base, behavior: reduz() ? "auto" : "smooth" });
  };

  const atualizar = () => {
    const max = trilho.scrollWidth - trilho.clientWidth;
    const p = max > 0 ? trilho.scrollLeft / max : 1;
    const i = fim() ? itens.length - 1 : atual();
    if (cur) cur.textContent = pad(i + 1);
    if (prog) prog.style.transform = `scaleX(${Math.max(0.04, Math.min(1, p))})`;
    if (ant) ant.disabled = trilho.scrollLeft <= 2;
    if (prox) prox.disabled = fim();
  };

  ant?.addEventListener("click", () => ir(atual() - 1));
  prox?.addEventListener("click", () => ir(fim() ? itens.length - 1 : atual() + 1));
  let raf = 0;
  trilho.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(atualizar); }, { passive: true });
  addEventListener("resize", atualizar, { passive: true });

  // Teclado: setas quando o foco está no trilho ou num cartão.
  trilho.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = atual() + (e.key === "ArrowRight" ? 1 : -1);
    ir(i);
    const foco = itens[Math.max(0, Math.min(itens.length - 1, i))];
    if (document.activeElement !== trilho) (foco.matches("a,button,[tabindex]") ? foco : foco.querySelector<HTMLElement>("a,button"))?.focus({ preventScroll: true });
  });

  // Arrastar com o mouse (só ponteiro mouse; toque e caneta usam a rolagem nativa).
  let arrastando = false, moveu = false, x0 = 0, s0 = 0;
  trilho.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    arrastando = true; moveu = false; x0 = e.clientX; s0 = trilho.scrollLeft;
  });
  addEventListener("pointermove", (e) => {
    if (!arrastando) return;
    const dx = e.clientX - x0;
    if (!moveu && Math.abs(dx) > 6) { moveu = true; trilho.classList.add("is-arrasto"); }
    if (moveu) { trilho.scrollLeft = s0 - dx; e.preventDefault(); }
  });
  const soltar = () => {
    if (!arrastando) return;
    arrastando = false;
    if (moveu) {
      trilho.classList.remove("is-arrasto");
      ir(atual());
    }
  };
  addEventListener("pointerup", soltar);
  addEventListener("pointercancel", soltar);
  // Depois de arrastar, o clique que sobra não abre o cartão.
  trilho.addEventListener("click", (e) => { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
  trilho.addEventListener("dragstart", (e) => e.preventDefault());

  atualizar();
}

document.querySelectorAll<HTMLElement>("[data-carrossel]").forEach(iniciar);
