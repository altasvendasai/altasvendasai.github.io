// ═══════════════════════════════════════════════════════════════
// TIPO "varias": a pessoa marca quantas opções quiser (outro:true abre campo livre).
// sozinha:"Não uso nenhuma" = opção que não combina com as outras: marcar ela desmarca o resto, e vice-versa.
// A resposta vai como texto, com as opções separadas por " · ".
// ═══════════════════════════════════════════════════════════════
window.VARIAS = (function(){
  const SEP = " · ";
  const css = document.createElement("style");
  css.textContent = `
.op.vr .dot{border-radius:.3rem}
.op.vr[aria-checked="true"] .dot{background:var(--verde-vivo);border-color:var(--verde-vivo)}
.op.vr[aria-checked="true"] .dot::after{content:"✓";width:auto;height:auto;background:none;border-radius:0;color:#06231A;font-size:.8rem;font-weight:800;line-height:1}`;
  document.head.appendChild(css);

  // separa o que é opção pronta do que foi escrito em "Outro"
  function le(p, v){
    const partes = String(v || "").split(SEP).filter(Boolean);
    return {marcadas: p.ops.filter(o => partes.includes(o)), outro: partes.filter(x => !p.ops.includes(x)).join(SEP)};
  }
  function campo(p, v){
    const {marcadas, outro} = le(p, v);
    const op = (o, on, txt) => `<button type="button" class="op vr" role="checkbox" aria-checked="${on}" data-v="${esc(o)}"><span class="dot"></span>${esc(txt)}</button>`;
    return `<div class="ops" role="group" aria-label="${esc(p.q)}">` + p.ops.map(o => op(o, marcadas.includes(o), o)).join("") +
      (p.outro ? op("__outro", !!outro, "Outro") : "") + `</div>` +
      (p.outro ? `<input id="voutro" class="outro" type="text" placeholder="Conta qual…" value="${esc(outro)}" ${outro ? "" : "hidden"}>` : "");
  }
  function liga(p, st, salvar){
    const bots = [...document.querySelectorAll(".op.vr")], out = document.getElementById("voutro");
    const on = b => b.getAttribute("aria-checked") === "true";
    const guarda = () => { st.r[p.id] = bots.filter(on).map(b => b.dataset.v === "__outro" ? out.value.trim() : b.dataset.v).filter(Boolean).join(SEP); salvar(); };
    bots.forEach(b => b.onclick = () => {
      b.setAttribute("aria-checked", String(!on(b)));
      if(p.sozinha && on(b)) bots.forEach(x => { if(x !== b && (b.dataset.v === p.sozinha || x.dataset.v === p.sozinha)) x.setAttribute("aria-checked", "false"); });
      if(out) out.hidden = !bots.some(x => x.dataset.v === "__outro" && on(x));
      if(b.dataset.v === "__outro" && on(b)) out.focus();
      document.getElementById("erro").textContent = ""; guarda(); });
    if(out) out.addEventListener("input", guarda);
  }
  return {campo, liga};
})();
