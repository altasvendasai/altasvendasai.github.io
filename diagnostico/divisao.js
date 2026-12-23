// ═══════════════════════════════════════════════════════════════
// TIPO "divisao": uma tela que divide o faturamento do mês
// em gastos e pró-labore, mostra o LUCRO, e divide o lucro em
// reinvestimento e reserva. Mostra se a conta fecha.
// Os números ficam em st.d; a resposta vai pro painel como texto pronto.
// ═══════════════════════════════════════════════════════════════
window.DIVISAO = (function(){
  const PARTES = [
    {id:"variavel", nome:"Produtos, materiais e impostos", dica:"o que aumenta quando vende mais"},
    {id:"fixo",     nome:"Gastos fixos",                   dica:"aluguel, salários, internet"},
    {id:"prolabore",nome:"Pró-labore",                     dica:"o seu salário"},
    {id:"reinveste",nome:"Reinvestimento",                 dica:"anúncio, equipamento, ferramentas, cursos, mentorias"},
    {id:"caixa",    nome:"Reserva da empresa",             dica:"o que fica guardado, sem gastar"}
  ];
  // o lucro aparece depois dos custos; o que vem depois sai do lucro
  const CUSTOS = ["variavel","fixo","prolabore"];

  // botões de cada item, pra quem não tem o valor
  const SEM = ["Não separo","Não sei"];
  const marca = (d, id) => d["sem_" + id] || "";

  const css = document.createElement("style");
  css.textContent = `
.div-linha{display:grid;grid-template-columns:minmax(0,1fr) 8.6rem;gap:.7rem;align-items:center;padding:.5rem 0;border-bottom:1px solid var(--linha)}
.div-linha label{font-weight:700;font-size:.98rem;line-height:1.25}
.div-linha small{display:block;font-weight:500;font-size:.8rem;color:var(--cinza)}
.div-linha .div-pct{color:var(--verde);font-weight:800}
.div-linha input[type=text]{margin:0;padding:.7rem .8rem;text-align:right}
.div-sem{grid-column:1/-1;display:flex;justify-content:flex-end;gap:.45rem;margin-top:-.25rem}
.div-sem button{font:inherit;font-size:.82rem;font-weight:700;color:var(--cinza);background:var(--branco);border:1.5px solid var(--linha);border-radius:999px;padding:.4rem .9rem;min-height:38px;cursor:pointer}
.div-sem button[aria-pressed="true"]{background:var(--tinta);border-color:var(--tinta);color:#fff}
.div-linha input:disabled{background:var(--gelo);color:var(--cinza)}
.div-total{background:var(--tinta);color:#fff;border-radius:14px;border:0;padding:.8rem .8rem .8rem 1rem;margin-bottom:.3rem}
.div-total small{color:var(--cinza-claro)}
.div-lucro{display:flex;justify-content:space-between;align-items:center;gap:.7rem;background:rgba(37,211,102,.14);border-radius:14px;padding:.8rem 1rem;margin:.6rem 0 .9rem;font-weight:800}
.div-lucro small{display:block;font-weight:500;font-size:.8rem;color:var(--cinza)}
.div-lucro b{font-size:1.15rem;white-space:nowrap;color:var(--verde-escuro)}
.div-lucro[data-neg="1"]{background:#FDECEA}.div-lucro[data-neg="1"] b{color:#B42318}
.div-sub{font-size:.92rem;font-weight:800;margin-top:.2rem}
.div-res{margin-top:.9rem;border-radius:14px;padding:.8rem 1rem;background:var(--branco);border:1.5px solid var(--linha);font-size:.95rem;font-weight:600}
.div-res b{display:block;font-size:1.1rem;font-weight:800}
.div-res[data-e=certo]{border-color:var(--verde)}
.div-res[data-e=passou]{border-color:#B42318}
.div-off{opacity:.4}`;
  document.head.appendChild(css);

  const num = v => { const n = parseFloat(String(v||"").replace(/[^\d,]/g,"").replace(",",".")); return isNaN(n) ? null : n; };
  const mascara = v => { const [i, c] = String(v).replace(/[^\d,]/g,"").split(",");
    const n = i ? Number(i.slice(0,10)).toLocaleString("pt-BR") : ""; return c === undefined ? n : (n || "0") + "," + c.slice(0,2); };
  const brl = n => "R$ " + n.toLocaleString("pt-BR", {maximumFractionDigits:2});
  const pct = (v, t) => Math.round(v / t * 100) + "%";

  function conta(d){
    const total = num(d.total), soma = PARTES.reduce((s, p) => s + (num(d[p.id]) || 0), 0);
    const custos = CUSTOS.reduce((s, id) => s + (num(d[id]) || 0), 0);
    return {total, resto: Math.round(((total || 0) - soma) * 100) / 100, algum: PARTES.some(p => num(d[p.id]) !== null || marca(d, p.id)),
      lucro: total && CUSTOS.every(id => num(d[id]) !== null) ? total - custos : null};
  }

  function campo(p, st){
    const d = st.d || {}, sem = st.r[p.id] === p.semResposta;
    const linha = (id, nome, dica, cls) => `<div class="div-linha ${cls||""}">
      <label for="div-${id}">${nome} <span class="div-pct" id="pct-${id}"></span><small>${dica}</small></label>
      <input id="div-${id}" data-div="${id}" type="text" inputmode="decimal" placeholder="R$" autocomplete="off" value="${mascara(d[id]||"")}" ${sem?"disabled":""}>${id==="total" ? "" :
      `<div class="div-sem" role="group" aria-label="${nome}">${SEM.map(s => `<button type="button" data-sem="${id}" data-v="${s}" aria-pressed="${marca(d,id)===s}" ${sem?"disabled":""}>${s}</button>`).join("")}</div>`}</div>`;
    return `<div id="divisao" class="${sem?"div-off":""}">${linha("total","Quanto entra por mês","tudo que a empresa recebe","div-total")}
      ${PARTES.filter(x => CUSTOS.includes(x.id)).map(x => linha(x.id, x.nome, x.dica)).join("")}
      <div class="div-lucro" id="div-lucro" aria-live="polite"><span><span id="lucro-nome">Lucro</span><small>o que sobra depois de pagar tudo</small></span><b id="lucro-valor"></b></div>
      <p class="div-sub">Do lucro, quanto vai pra:</p>
      ${PARTES.filter(x => !CUSTOS.includes(x.id)).map(x => linha(x.id, x.nome, x.dica)).join("")}
      <div class="div-res" id="div-res" aria-live="polite"></div></div>
      <label class="sem"><input type="checkbox" id="div-sem" ${sem?"checked":""}> ${p.semResposta}</label>`;
  }

  function resposta(d){
    const c = conta(d); if(!c.total) return "";
    const parte = p => { const v = num(d[p.id]); return p.nome + ": " + (v === null ? (marca(d, p.id).toLowerCase() || "não informou") : `${brl(v)} (${pct(v, c.total)})`); };
    const lista = custo => PARTES.filter(p => CUSTOS.includes(p.id) === custo).map(parte);
    const fim = c.resto > 0 ? "Sem destino: " + brl(c.resto) : c.resto < 0 ? "Saiu a mais do que entrou: " + brl(-c.resto) : "A conta fecha";
    return [`Entra por mês: ${brl(c.total)}`, ...lista(true), c.lucro === null ? "Lucro: não dá pra calcular" : `Lucro: ${brl(c.lucro)} (${pct(c.lucro, c.total)})`, ...lista(false), fim].join(" · ");
  }

  function pinta(d){
    const c = conta(d), el = document.getElementById("div-res");
    PARTES.forEach(p => { const v = num(d[p.id]); document.getElementById("pct-" + p.id).textContent = v !== null && c.total ? pct(v, c.total) : ""; });
    const L = document.getElementById("div-lucro"), neg = c.lucro !== null && c.lucro < 0;
    L.dataset.neg = neg ? "1" : "";
    document.getElementById("lucro-nome").textContent = neg ? "Prejuízo" : "Lucro";
    document.getElementById("lucro-valor").textContent = c.lucro === null ? (CUSTOS.some(id => marca(d, id)) ? "Não dá pra saber" : "–") : `${brl(Math.abs(c.lucro))} (${pct(Math.abs(c.lucro), c.total)})`;
    let e = "", t = "Começa por quanto entra no mês.";
    if(c.total && !c.algum) t = `Agora divide ${brl(c.total)} nas linhas de cima.`;
    else if(c.total && c.resto > 0) t = `<b>${brl(c.resto)} sem destino</b>${PARTES.some(p => marca(d, p.id)) ? "Aí dentro está o que você não sabe ou não separa." : "Sabe pra onde vai esse dinheiro?"}`;
    else if(c.total && c.resto < 0){ e = "passou"; t = `<b>Saiu ${brl(-c.resto)} a mais do que entrou</b>`; }
    else if(c.total){ e = "certo"; t = `<b>A conta fechou ✓</b>`; }
    el.dataset.e = e; el.innerHTML = t;
  }

  function liga(p, st, salvar){
    st.d = st.d || {};
    const campos = [...document.querySelectorAll("[data-div]")], sem = document.getElementById("div-sem");
    campos.forEach((c, i) => {
      c.addEventListener("input", () => { c.value = mascara(c.value); if(c.value) solta(c.dataset.div); st.d[c.dataset.div] = c.value; st.r[p.id] = resposta(st.d); salvar(); pinta(st.d); });
      c.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); (campos[i+1] || document.getElementById("seg")).focus(); } });
    });
    const bots = [...document.querySelectorAll("[data-sem]")];
    const solta = id => { delete st.d["sem_" + id]; bots.filter(b => b.dataset.sem === id).forEach(b => b.setAttribute("aria-pressed", "false")); };
    bots.forEach(b => b.onclick = () => {
      const id = b.dataset.sem, tirar = marca(st.d, id) === b.dataset.v; solta(id);
      if(!tirar){ st.d["sem_" + id] = b.dataset.v; b.setAttribute("aria-pressed", "true"); st.d[id] = ""; document.getElementById("div-" + id).value = ""; }
      st.r[p.id] = resposta(st.d); salvar(); pinta(st.d); });
    sem.onchange = () => { [...campos, ...bots].forEach(c => c.disabled = sem.checked);
      document.getElementById("divisao").classList.toggle("div-off", sem.checked);
      st.r[p.id] = sem.checked ? p.semResposta : resposta(st.d); salvar(); };
    pinta(st.d);
  }
  return {campo, liga, resposta};
})();
