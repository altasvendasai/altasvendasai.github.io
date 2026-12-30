// ═══════════════════════════════════════════════════════════════
// FORMULÁRIO DE UMA PERGUNTA POR TELA
// Usado por /diagnostico/empresas/ (diagnóstico na hora) e /diagnostico/mapa/ (mapa de ação).
// FORM.abre({chave, P, intro, fim, textoFim}) · tipos: texto, tel, valor, longo, escolha, varias (varias.js)
// semResposta: texto ou lista de caixinhas que valem como resposta.
// ═══════════════════════════════════════════════════════════════
const esc = s => String(s??"").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const app = document.getElementById("app");
const MODO = new URLSearchParams(location.search).get("teste");
const TESTE = MODO !== null; // ?teste: passa sem responder e NÃO envia nada · ?teste=falha: simula o envio falhando

// === BLOCO 1: GUARDAR NO APARELHO ===
const CAIXA = {
  le: k => { try{ return JSON.parse(localStorage.getItem(k) || "null"); }catch(e){ return null; } },
  poe: (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
  tira: k => { try{ localStorage.removeItem(k); }catch(e){} }
};
const novoRef = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");

// === BLOCO 2: ENVIO ===
// Cada formulário vira uma linha na tabela do painel. "ref" liga o diagnóstico ao mapa da mesma pessoa,
// e o painel usa ele pra não repetir quem foi enviado duas vezes.
const ENVIO = (function(){
  let sb = null;
  async function manda(respostas){
    if(MODO === "falha") return {message:"falha de teste"};
    if(TESTE) return null;
    // banco fora do ar pode nunca responder: depois de 25 segundos conta como falha
    const envia = async () => {
      sb = sb || window.supabase.createClient(DIAG.supabaseUrl, DIAG.supabaseKey);
      return (await sb.from(DIAG.tabela).insert({ respostas, enviado_em: new Date().toISOString() })).error;
    };
    try{ return await Promise.race([envia(), new Promise(ok => setTimeout(() => ok({message:"demorou demais"}), 25000))]); }
    catch(e){ return e; }
  }
  // o que não foi enviado espera no aparelho e tenta de novo sozinho
  const FILA = "av-fila-envio" + (TESTE ? "-teste" : "");
  let rodando = false;
  async function esvazia(){
    if(rodando) return; rodando = true;
    try{
      for(const item of CAIXA.le(FILA) || []){
        if(await manda(item)) break;
        CAIXA.poe(FILA, (CAIXA.le(FILA) || []).filter(x => !(x.ref === item.ref && x.formulario === item.formulario)));
      }
    } finally { rodando = false; }
  }
  function poeNaFila(respostas){ CAIXA.poe(FILA, [...(CAIXA.le(FILA) || []), respostas]); return tenta(); }
  async function tenta(){
    for(const espera of [0, 5000, 20000, 60000]){
      if(espera) await new Promise(ok => setTimeout(ok, espera));
      await esvazia();
      if(!(CAIXA.le(FILA) || []).length) return;
    }
  }
  window.addEventListener("online", esvazia);
  return {manda, poeNaFila, tenta};
})();

// === BLOCO 3: PERGUNTAS ===
window.FORM = (function(){
  let cfg, P, st;
  const salvar = () => CAIXA.poe(cfg.chave, st);
  const lista = v => [].concat(v || []);
  // soSe: só aparece com aquela resposta (valor) ou se a resposta tiver aquele trecho (contem, pra "varias")
  const pula = p => { if(!p.soSe) return false; const v = String(st.r[p.soSe.id] ?? ""); return !(p.soSe.contem ? v.includes(p.soSe.contem) : lista(p.soSe.valor).includes(v)); };
  const visiveis = () => P.map((p, i) => i).filter(i => !pula(P[i]));
  const dinheiro = v => { const d = String(v).replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 9); return d ? "R$ " + Number(d).toLocaleString("pt-BR") : ""; };
  function telefone(v){
    const d = v.replace(/\D/g,"").slice(0,11);
    if(d.length<=2) return d; if(d.length<=7) return `(${d.slice(0,2)}) ${d.slice(2)}`;
    return `(${d.slice(0,2)}) ${d.slice(2,d.length-4)}-${d.slice(-4)}`;
  }
  function faltando(p){
    const v = String(st.r[p.id] ?? "").trim();
    if(p.tipo === "tel" && v && v.replace(/\D/g,"").length < 10) return "Confere o número com DDD.";
    if(v || p.opcional) return "";
    if(p.tipo === "varias") return "Marca pelo menos uma opção.";
    if(p.tipo === "escolha") return "Escolhe uma opção pra continuar.";
    return p.semResposta ? "Escreve a resposta ou marca uma das opções." : "Responde essa pra gente continuar.";
  }

  function progresso(feitas, txt){
    document.getElementById("barra").style.width = Math.round(feitas * 100) + "%";
    document.getElementById("contador").textContent = txt || "";
  }

  // tela de abertura: o HTML vem da página e precisa ter o botão #go
  function intro(){
    st.i = -1; salvar(); progresso(0);
    app.innerHTML = cfg.intro(st); window.scrollTo({top:0});
    document.getElementById("go").onclick = () => {
      if(cfg.antes){ const e = cfg.antes(st); if(e){ document.getElementById("erro").textContent = e; return; } }
      const falta = visiveis().find(i => faltando(P[i]) || (P[i].opcional && st.r[P[i].id] === undefined));
      st.i = TESTE || falta === undefined ? visiveis()[0] : falta; salvar(); tela();
    };
  }

  function tela(){
    const p = P[st.i], v = st.r[p.id] ?? "", vis = visiveis(), k = vis.indexOf(st.i);
    const sems = lista(p.semResposta), sem = sems.includes(v);
    let campo;
    if(p.tipo === "varias") campo = VARIAS.campo(p, v);
    else if(p.tipo === "escolha"){
      const ehOutro = p.outro && v && !p.ops.includes(v);
      campo = `<div class="ops" role="radiogroup" aria-label="${esc(p.q)}">` +
        p.ops.map(o => `<button type="button" class="op" role="radio" aria-checked="${v===o}" data-v="${esc(o)}"><span class="dot"></span>${esc(o)}</button>`).join("") +
        (p.outro ? `<button type="button" class="op" role="radio" aria-checked="${!!ehOutro}" data-v="__outro"><span class="dot"></span>Outro</button>` : "") + `</div>` +
        (p.outro ? `<input id="outro" class="outro" type="text" placeholder="Conta qual…" aria-label="Qual?" value="${ehOutro?esc(v):""}" ${ehOutro?"":"hidden"}>` : "");
    } else {
      campo = p.tipo === "longo"
        ? `<textarea id="f" aria-label="${esc(p.q)}" placeholder="${esc(p.ph||"Escreve aqui…")}">${sem?"":esc(v)}</textarea>`
        : `<input id="f" type="${p.tipo==="tel"?"tel":"text"}" inputmode="${{tel:"tel",valor:"numeric"}[p.tipo]||"text"}" aria-label="${esc(p.q)}" placeholder="${esc(p.ph||"")}" value="${sem?"":esc(v)}" autocomplete="${{nome:"given-name",whatsapp:"tel"}[p.id]||"off"}">`;
      if(sems.length) campo += `<div class="semresp">` + sems.map(o => `<label class="sem"><input type="checkbox" data-sem="${esc(o)}" ${v===o?"checked":""}> ${esc(o)}</label>`).join("") + `</div>`;
    }
    app.innerHTML = `<section class="tela">
      <p class="eyebrow">${esc(p.grupo)}</p>
      <h1 class="q">${esc(p.q)}${p.opcional?'<span class="opc">opcional</span>':""}</h1>
      ${p.ajuda ? `<p class="ajuda">${esc(p.ajuda)}</p>` : ""}
      ${campo}
      <p class="erro" id="erro" role="alert"></p>
      <div class="nav"><button class="voltar" id="volta" type="button">← Voltar</button>
        <button class="btn" id="seg" type="button">${k === vis.length - 1 ? esc(cfg.textoFim) : "Continuar →"}</button></div>
      <div id="saida"></div></section>`;
    progresso(k / vis.length, `Pergunta ${k + 1} de ${vis.length}`); window.scrollTo({top:0});

    const f = document.getElementById("f"), caixas = [...app.querySelectorAll("[data-sem]")];
    if(f){
      if(!sem) setTimeout(() => f.focus({preventScroll:true}), 60);
      f.addEventListener("input", () => {
        if(p.tipo === "tel") f.value = telefone(f.value);
        if(p.tipo === "valor") f.value = dinheiro(f.value);
        caixas.forEach(c => c.checked = false);
        st.r[p.id] = f.value; salvar();
      });
      if(p.tipo !== "longo") f.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); avancar(); } });
    }
    caixas.forEach(c => c.onchange = () => {
      caixas.forEach(x => { if(x !== c) x.checked = false; });
      f.value = ""; st.r[p.id] = c.checked ? c.dataset.sem : ""; salvar(); document.getElementById("erro").textContent = "";
    });
    if(p.tipo === "varias") VARIAS.liga(p, st, salvar);
    if(p.tipo === "escolha"){
      const out = document.getElementById("outro");
      app.querySelectorAll(".op").forEach(b => b.onclick = () => {
        app.querySelectorAll(".op").forEach(x => x.setAttribute("aria-checked", String(x === b)));
        if(b.dataset.v === "__outro"){ out.hidden = false; out.focus(); st.r[p.id] = out.value.trim(); return salvar(); }
        if(out) out.hidden = true;
        st.r[p.id] = b.dataset.v; salvar();
        // a última não avança sozinha: quem termina é a pessoa, no botão
        if(k < vis.length - 1) setTimeout(() => { if(P[st.i] === p && document.contains(b)) avancar(); }, 220);
      });
      if(out){
        out.addEventListener("input", () => { st.r[p.id] = out.value; salvar(); });
        out.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); avancar(); } });
      }
    }
    document.getElementById("seg").onclick = avancar;
    document.getElementById("volta").onclick = () => { const a = visiveis().filter(i => i < st.i).pop(); if(a === undefined) return intro(); st.i = a; salvar(); tela(); };
  }

  function avancar(){
    const p = P[st.i], e = TESTE ? "" : faltando(p);
    if(e){ document.getElementById("erro").textContent = e; return; }
    if(st.r[p.id] === undefined) st.r[p.id] = "";
    const n = visiveis().find(i => i > st.i);
    if(n !== undefined){ st.i = n; salvar(); return tela(); }
    salvar(); cfg.fim(st);
  }

  // só as respostas das perguntas que apareceram, na ordem
  function respostas(formulario){
    const r = {formulario, ref: st.ref};
    P.forEach(p => { if(pula(p)) return; const v = String(st.r[p.id] ?? "").trim(); if(v) r[p.id] = v; });
    return r;
  }

  function abre(c){
    cfg = c; P = c.P;
    st = CAIXA.le(c.chave); if(!st || !st.r) st = {i:-1, r:{}};
    if(c.ref) st.ref = c.ref; else if(!st.ref) st.ref = novoRef();
    return st;
  }
  return {abre, intro, respostas, salvar, progresso, telefone};
})();
