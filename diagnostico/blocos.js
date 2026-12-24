// ═══════════════════════════════════════════════════════════════
// BLOCOS DO DIAGNÓSTICO: tela inicial com os blocos em ordem.
// Bloco = perguntas seguidas com o mesmo "grupo" em perguntas.js.
// Terminou um, volta pra tela inicial com ✓ e libera o próximo.
// Usa P, st, pula, faltando, salvar, telaPergunta e TESTE da página.
// ═══════════════════════════════════════════════════════════════
window.BLOCOS = (function(){
  const css = document.createElement("style");
  css.textContent = `
.blocos{list-style:none;display:flex;flex-direction:column;gap:.6rem;margin:.4rem 0 0}
.bloco{width:100%;display:flex;align-items:center;gap:.9rem;text-align:left;font:inherit;color:var(--texto);background:var(--branco);
  border:1.5px solid var(--linha);border-radius:16px;padding:.85rem 1rem;cursor:pointer}
.bloco .n{flex:none;width:2.2rem;height:2.2rem;border-radius:50%;display:grid;place-items:center;font-weight:800;border:2px solid var(--linha);color:var(--cinza)}
.bloco b{display:block;font-weight:800;line-height:1.25}
.bloco small{display:block;font-size:.84rem;color:var(--cinza);font-weight:500}
.bloco .fim{margin-left:auto;flex:none;font-size:.84rem;font-weight:700;color:var(--verde)}
.bloco[data-e=atual]{border-color:var(--verde);box-shadow:0 0 0 3px rgba(18,140,74,.12)}
.bloco[data-e=atual] .n{background:var(--tinta);border-color:var(--tinta);color:#fff}
.bloco[data-e=feito] .n{background:var(--verde-vivo);border-color:var(--verde-vivo);color:#06231A}
.bloco[data-e=trancado]{cursor:not-allowed;background:transparent}
.bloco[data-e=trancado] b{color:var(--cinza)}`;
  document.head.appendChild(css);

  const nomes = () => [...new Set(P.map(p => p.grupo))];
  // índices das perguntas que aparecem pra essa pessoa
  const visiveis = b => P.map((p, i) => i).filter(i => P[i].grupo === b && !pula(i));
  const primeiraFalta = b => visiveis(b).find(i => faltando(P[i]));
  const feito = b => (st.feitos || []).includes(b) && (TESTE || primeiraFalta(b) === undefined);
  const atual = () => nomes().find(b => !feito(b));

  // quem já tinha começado antes de existir bloco: aproveita os que estão completos
  function prepara(){
    if(st.feitos) return;
    st.feitos = [];
    if(TESTE) return;
    for(const b of nomes()){ if(primeiraFalta(b) !== undefined || !visiveis(b).some(i => st.r[P[i].id])) break; st.feitos.push(b); }
    st.i = -1;
  }

  function lista(){
    // o último bloco fica aberto até enviar (ex.: a internet caiu na hora do envio)
    if(atual() === undefined) st.feitos = st.feitos.filter(b => b !== nomes().pop());
    const at = atual();
    return `<ol class="blocos">` + nomes().map((b, k) => {
      const e = feito(b) ? "feito" : b === at ? "atual" : "trancado", n = visiveis(b).length;
      return `<li><button type="button" class="bloco" data-b="${k}" data-e="${e}" ${e === "trancado" ? "disabled" : ""}>
        <span class="n" aria-hidden="true">${e === "feito" ? "✓" : k + 1}</span>
        <span><b>${b}</b><small>${n} ${n === 1 ? "pergunta" : "perguntas"}</small></span>
        <span class="fim">${e === "feito" ? "Revisar" : e === "trancado" ? `<span style="color:var(--cinza)" aria-label="Trancado">🔒</span>` : ""}</span></button></li>`; }).join("") + `</ol>`;
  }

  // só abre bloco feito ou o próximo da ordem
  function abre(b){
    if(!feito(b) && b !== atual()) return;
    const v = visiveis(b), falta = primeiraFalta(b);
    st.i = !feito(b) && v.includes(st.i) && (TESTE || falta === undefined || st.i <= falta) ? st.i : feito(b) || TESTE || falta === undefined ? v[0] : falta;
    salvar(); telaPergunta(); window.scrollTo({top:0});
  }
  function ligaLista(){
    document.querySelectorAll(".bloco").forEach(x => x.onclick = () => abre(nomes()[x.dataset.b]));
    document.getElementById("go").onclick = () => abre(atual());
  }
  function botao(){
    const k = nomes().indexOf(atual()), comecou = visiveis(atual()).some(i => st.r[P[i].id]);
    return `${comecou ? "Continuar" : "Começar"} bloco ${k + 1} →`;
  }

  // próxima e anterior dentro do mesmo bloco (undefined = acabou o bloco)
  const proxima = () => visiveis(P[st.i].grupo).find(i => i > st.i);
  const anterior = () => visiveis(P[st.i].grupo).filter(i => i < st.i).pop();
  const ultimo = () => { const n = nomes(); return P[st.i].grupo === n[n.length - 1]; };
  function conclui(){ const b = P[st.i].grupo; st.feitos = [...new Set([...(st.feitos || []), b])]; }

  function progresso(){
    const naPergunta = !!document.getElementById("seg"), bs = nomes();
    let pct, txt;
    if(naPergunta){ const v = visiveis(P[st.i].grupo), k = v.indexOf(st.i); pct = k / v.length; txt = `Pergunta ${k + 1} de ${v.length}`; }
    else { const f = bs.filter(feito).length; pct = f / bs.length; txt = f ? `${f} de ${bs.length} blocos` : ""; }
    document.getElementById("barra").style.width = Math.round(pct * 100) + "%";
    document.getElementById("contador").textContent = txt;
  }
  return {prepara, lista, ligaLista, botao, proxima, anterior, ultimo, conclui, progresso, atual, nomes, algum:() => nomes().some(feito)};
})();
