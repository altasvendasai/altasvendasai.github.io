// ═══════════════════════════════════════════════════════════════
// BOTÕES QUE AFUNDAM: no toque rápido do celular o :active pisca e some,
// então a classe "afunda" segura o botão embaixo por um instante e solta.
// O jeito de afundar (sombra, distância) fica no CSS de cada página.
// ═══════════════════════════════════════════════════════════════
(function(){
  const SEGURA = 140;   // tempo mínimo embaixo, em ms
  let atual = null, desde = 0;
  const solta = b => { b.classList.remove("afunda"); };
  addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn,.seta");
    if(!b || b.disabled || e.button) return;
    if(atual) solta(atual);
    atual = b; desde = performance.now(); b.classList.add("afunda"); });
  addEventListener("pointerup", () => {
    if(!atual) return;
    const b = atual; atual = null;
    setTimeout(solta, Math.max(0, SEGURA - (performance.now() - desde)), b); });
  // o dedo arrastou pra rolar a página: não foi toque no botão
  addEventListener("pointercancel", () => { if(atual) solta(atual); atual = null; });
  // voltou pra página pelo "voltar" do celular: nenhum botão fica marcado
  addEventListener("pageshow", () => document.querySelectorAll(".afunda").forEach(solta));
})();
