// ═══════════════════════════════════════════════════════════════
// PÁGINA DO MAPA DE AÇÃO: /mapa/?c=CODIGO (um link por cliente)
// O banco só manda o passo a passo de quem já pagou. Antes disso vêm só os títulos e o resumo cortado,
// então não adianta olhar o código da página. Sem banco: /mapa/?exemplo e /mapa/?exemplo=pago.
//   BLOCO 1: ligação com o banco   BLOCO 2: pedaços da tela   BLOCO 3: antes da compra
//   BLOCO 4: depois da compra      BLOCO 5: Pix               BLOCO 6: começo
// ═══════════════════════════════════════════════════════════════
// === BLOCO 1: LIGAÇÃO COM O BANCO DO FALCON ===
// Chave pública do navegador (a mesma que o app já usa). Ela não abre nenhuma tabela.
const BANCO = "https://snbxaudykjpqqgocgaoz.supabase.co", CHAVE = "sb_publishable_rObp-4IhXg33NkL3P-czVg_aNl9VaxG";
const PRECO = 97, HUMANO = "5551982276577", FALCON = "https://estilo-falcon.web.app/";
const Q = new URLSearchParams(location.search), CODIGO = (Q.get("c") || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 40);
const DEMO = Q.has("exemplo");
const app = document.getElementById("app"), caixa = document.getElementById("pix");
let mapa = null;

async function chama(caminho, corpo) {
  const corta = new AbortController(), t = setTimeout(() => corta.abort(), 25000);
  try {
    const r = await fetch(BANCO + caminho, { method: "POST", signal: corta.signal, body: JSON.stringify(corpo),
      headers: { "Content-Type": "application/json", apikey: CHAVE, Authorization: "Bearer " + CHAVE } });
    if (!r.ok) throw new Error("banco " + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
const metade = t => { const p = t.split(" "); return p.slice(0, Math.ceil(p.length / 2)).join(" "); };
let demoPago = Q.get("exemplo") === "pago";
const LIGA = DEMO ? {
  ver: async () => ({ nome: EXEMPLO.nome, negocio: EXEMPLO.negocio, pago: demoPago, etapas: demoPago ? EXEMPLO.etapas : EXEMPLO.etapas.map(e => ({ titulo: e.titulo, andar: e.andar, previa: metade(e.resumo) })) }),
  criar: async () => ({ copia: "PIX-DE-EXEMPLO-NAO-PAGAR-00020126", qr: "" }),
  pago: async () => demoPago
} : {
  ver: () => chama("/rest/v1/rpc/mapa_ver", { p_codigo: CODIGO }),
  criar: () => chama("/functions/v1/mapa-pix", { action: "criar", codigo: CODIGO }),
  pago: async () => !!(await chama("/functions/v1/mapa-pix", { action: "status", codigo: CODIGO })).pago
};

// === BLOCO 2: PEDAÇOS DA TELA ===
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const zap = t => `https://wa.me/${HUMANO}?text=${encodeURIComponent(t)}`;
const fora = (url, texto, classe = "") => `<a class="btn ${classe}" href="${esc(url)}" target="_blank" rel="noopener">${esc(texto)}</a>`;
const paragrafos = l => l.map(p => `<p>${esc(p)}</p>`).join("");
// Linha "1. ..." vira lista numerada, "- ..." vira lista, "Pronto quando: ..." fica em destaque
function passoHtml(texto) {
  let sai = "", lista = "";
  const fecha = () => { if (lista) sai += `</${lista}>`; lista = ""; };
  for (const l of String(texto || "").split("\n").map(x => x.trim()).filter(Boolean)) {
    const m = l.match(/^(\d+[.)]|[-•])\s+(.*)$/);
    if (m) { const t = /^\d/.test(m[1]) ? "ol" : "ul"; if (lista !== t) { fecha(); sai += `<${t}>`; lista = t; } sai += `<li>${esc(m[2])}</li>`; }
    else { fecha(); sai += `<p${/^pronto quando/i.test(l) ? ' class="pronto"' : ""}>${esc(l)}</p>`; }
  }
  fecha(); return sai;
}
// Depois da linha "Material de apoio:" vem a explicação mastigada. "> Assunto" abre um bloco dela.
function partes(e) {
  const [fazer, ...resto] = String(e.completo || "").split(/^[ \t]*material de apoio[ \t]*:[ \t]*$/im), blocos = [];
  for (const l of resto.join("\n").split("\n").map(x => x.trim()).filter(Boolean)) {
    const t = l.match(/^>\s*(.+)$/);
    if (t) blocos.push({ titulo: t[1], texto: "" });
    else { if (!blocos.length) blocos.push({ titulo: "", texto: "" }); blocos[blocos.length - 1].texto += l + "\n"; }
  }
  return { fazer, blocos };
}
const apoioHtml = b => b.length ? `<details class="apoio"><summary><span><b>Como fazer, mastigado</b><small>${esc(b.map(x => x.titulo).filter(Boolean).slice(0, 3).join(", "))}${b.length > 3 ? " e mais" : ""}</small></span></summary>${b.map(x => `<div class="bloco">${x.titulo ? `<h4>${esc(x.titulo)}</h4>` : ""}${passoHtml(x.texto)}</div>`).join("")}</details>` : "";
// "Rótulo: conteúdo" vira uma linha do quadro. Rótulo sem conteúdo não aparece.
const linhasModelo = e => String(e.modelo || "").split("\n").map(l => l.trim()).filter(l => l && !/:$/.test(l)).map(l => { const i = l.indexOf(":"); return i > 0 ? [l.slice(0, i), l.slice(i + 1).trim()] : ["", l]; });
const modeloHtml = e => { const l = linhasModelo(e); return l.length ? `<dl class="modelo">${l.map(([a, b]) => `<div>${a ? `<dt>${esc(a)}</dt>` : ""}<dd>${esc(b)}</dd></div>`).join("")}</dl>` : ""; };
// Etapas seguidas do mesmo andar ficam juntas. Mapa sem andar continua numa lista só.
function andares(m) {
  const g = [];
  m.etapas.forEach((e, i) => { const n = e.andar || ""; if (!g.length || g[g.length - 1].nome !== n) g.push({ nome: n, itens: [] }); g[g.length - 1].itens.push([e, i]); });
  return g.map(x => { const i = x.nome.indexOf(":"); return { ...x, curto: i > 0 ? x.nome.slice(0, i) : x.nome, sobre: i > 0 ? x.nome.slice(i + 1).trim() : "" }; });
}
const quantas = n => `${n} ${n > 1 ? "etapas" : "etapa"}`;
// O castelo desenhado: o primeiro andar fica embaixo, e tocar leva até ele
const casteloHtml = g => `<nav class="castelo" aria-label="Andares do castelo"><span class="mastro" aria-hidden="true"></span>${g.map((a, i) => `<a href="#andar-${i}" style="--i:${i};--n:${g.length}"><b>${esc(a.curto)}</b><span>${esc(a.sobre)}</span></a>`).reverse().join("")}</nav>
  <p class="nota">Começa por baixo e sobe um andar por vez. Toca num andar pra abrir.</p>`;
function etapasHtml(m, cartao) {
  const g = andares(m), lista = a => `<ol class="etapas">${a.itens.map(([e, i]) => cartao(e, i)).join("")}</ol>`;
  if (!g.some(a => a.nome)) return g.map(lista).join("");
  return casteloHtml(g) + g.map((a, i) => `<details class="andar" id="andar-${i}"${i ? "" : " open"}><summary><span><b>${esc(a.curto || "Mais etapas")}</b>${esc(a.sobre)}<small>${quantas(a.itens.length)}</small></span></summary>${lista(a)}</details>`).join("");
}
app.addEventListener("click", ev => {
  const a = ev.target.closest(".castelo a"); if (!a) return;
  ev.preventDefault(); const d = document.querySelector(a.getAttribute("href")); d.open = true; d.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
});
const topo = (sobre, titulo) => `<p class="negocio">${esc(sobre)}</p><h1>${esc(titulo)}</h1>`;

const levaHtml = () => `<div class="leva">${TX.leva.map(l => `<div><b>${esc(l[0])}</b><p>${esc(l[1])}</p></div>`).join("")}</div>`;

// === BLOCO 3: ANTES DA COMPRA ===
function telaPrevia(m) {
  app.innerHTML = `${topo(m.negocio, `${m.nome}, teu mapa de ação ficou pronto`)}
  <p class="aviso">${esc(TX.aviso)}</p>
  <section class="sec"><h2>O castelo do teu negócio</h2><p class="lead">${esc(TX.castelo)}</p>
    ${etapasHtml(m, (e, i) => `<li class="etapa"><span class="n">Etapa ${i + 1} de ${m.etapas.length}</span><h3>${esc(e.titulo)}</h3>
      <p class="corte">${esc(e.previa)}…</p><p class="trava">🔒 Abre depois da compra</p></li>`)}</section>
  <section class="sec"><h2>O que tu leva</h2>${levaHtml()}<p class="segura">${esc(TX.levaFim)}</p></section>
  <section class="sec oferta" id="oferta"><h2>Mapa de ação completo</h2><p class="preco">R$ ${PRECO}</p><p class="tem">${esc(TX.mapaTem)}</p>
    <div class="bonus"><b>+ Bônus: ${esc(TX.bonus)}</b><span>${esc(TX.bonusDepois)}</span><span>${esc(TX.bonusSo)}</span></div>
    <h3>O que tu recebe no Falcon grátis</h3>
    <ul class="recebe">${TX.recebe.map(r => `<li>${esc(r[0])}${r[1] ? `<small>${esc(r[1])}</small>` : ""}</li>`).join("")}</ul>
    <button class="btn" id="comprar">Quero meu mapa + Falcon grátis →</button>
    <p class="nota">Pagamento por Pix. O passo a passo abre nesta mesma página.</p></section>`;
  document.getElementById("comprar").onclick = comprar;
}

// === BLOCO 4: DEPOIS DA COMPRA ===
const LINKS = m => ({ castelo: DEMO ? FALCON : `${FALCON.replace(/\/$/, "")}/?castelo=${encodeURIComponent(CODIGO)}`, falcon: FALCON, comunidade: FALCON,
  mentoria: zap(`Oi! Comprei o mapa de ação${m.negocio && !DEMO ? ` (${m.negocio})` : ""} e quero saber da mentoria.`), ia: zap("Oi! Comprei o mapa de ação e quero ligar a IA no meu WhatsApp.") });
function telaMapa(m) {
  const L = LINKS(m);
  app.innerHTML = `${topo(m.negocio, `${m.nome}, teu mapa está liberado`)}
  <section class="sec"><h2>Começa a construir</h2><p class="lead">${esc(TX.castelAbrir)}</p></section>
  <div class="pilha">${fora(L.castelo, "Abrir meu castelo no Falcon")}<button class="btn escuro" id="muse">Compartilhar com o Muse</button></div>
  <p class="nota" id="muse-nota" role="status">Gera um PDF do mapa pra tu mandar no WhatsApp do Muse.</p>
  <section class="sec"><h2>O castelo do teu negócio</h2>
    ${etapasHtml(m, (e, i) => { const p = partes(e); return `<li class="etapa"><span class="n">Etapa ${i + 1} de ${m.etapas.length}</span><h3>${esc(e.titulo)}</h3>
      <p>${esc(e.resumo)}</p>${modeloHtml(e)}<div class="passo">${e.modelo ? "<b>O que fazer</b>" : ""}${passoHtml(p.fazer)}</div>${apoioHtml(p.blocos)}
      ${e.dificil ? `<a class="btn claro" href="#mentoria">Quero acompanhamento na mentoria</a>` : ""}</li>`; })}</section>
  <section class="sec"><h2>Quando ligar a IA no WhatsApp</h2><p>São ${esc(TX.iaPreco)}. Vale a pena quando:</p>
    <ul class="sinais">${TX.iaSinais.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
    <p class="segura"><b>Ainda não bateu?</b> ${esc(TX.iaAinda)}</p></section>
  <section class="sec escura"><h2>${esc(TX.fecho)}</h2><div class="pilha">${fora(L.falcon, "Ativar meu Falcon grátis")}<a class="btn claro" href="#mentoria">Quero acompanhamento na mentoria</a></div></section>
  <section class="sec" id="mentoria"><h2>Mentoria</h2>
    ${TX.mentoria.map(t => `<div class="ment"><div class="topm"><span>${esc(t[0])}</span><span>${esc(t[1])}</span></div><p>${esc(t[2])}</p>${fora(zap(`Oi! Comprei o mapa de ação e quero a mentoria "${t[0]}".`), "Quero essa", "claro")}</div>`).join("")}
    <p>${esc(TX.mentoriaInclui)}</p><p class="nota">${esc(TX.mentoriaExtra)}</p></section>`;
  const b = document.getElementById("muse"), nota = document.getElementById("muse-nota");
  b.onclick = async () => {
    b.disabled = true; b.textContent = "Montando o PDF…";
    try { nota.textContent = await enviarMapaPdf(m, LINKS(m)); }
    catch (e) { nota.textContent = "Não consegui montar o PDF agora. Confere a internet e toca de novo."; }
    b.disabled = false; b.textContent = "Compartilhar com o Muse";
  };
}

// === BLOCO 5: PIX ===
let vigia = 0;
const paraVigia = () => { clearInterval(vigia); vigia = 0; };
async function liberou() {
  paraVigia(); mapa = await LIGA.ver(); if (!mapa?.pago) return;
  if (caixa.open) caixa.close(); telaMapa(mapa); scrollTo(0, 0);
}
async function confere() { try { if (await LIGA.pago()) await liberou(); } catch (e) {} }
async function comprar() {
  const fecha = `<button class="voltar" data-fecha>Fechar</button>`;
  const liga = () => caixa.querySelectorAll("[data-fecha]").forEach(b => b.onclick = () => caixa.close());
  caixa.innerHTML = `<h2 id="pix-t">Gerando teu Pix…</h2>${fecha}`; liga(); caixa.showModal();
  try {
    const p = await LIGA.criar(); if (p.pago) return liberou(); if (!p.copia) throw new Error("sem pix");
    caixa.innerHTML = `<h2 id="pix-t">Pix de R$ ${PRECO}</h2><div class="qr">${p.qr ? `<img alt="QR Code do Pix" src="data:image/png;base64,${esc(p.qr)}">` : "Aqui aparece o QR Code"}</div>
      <p class="cod">${esc(p.copia)}</p><button class="btn" id="copiar">Copiar código do Pix</button>
      <p class="espera" role="status">Esperando o pagamento…</p><p class="nota">Pagou? O mapa abre sozinho aqui em alguns segundos.</p>
      ${DEMO ? `<button class="btn escuro" id="simula">Simular que pagou</button>` : ""}${fecha}`; liga();
    document.getElementById("copiar").onclick = async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(p.copia); }
      catch (_) { const t = document.createElement("textarea"); t.value = p.copia; caixa.append(t); t.select(); document.execCommand("copy"); t.remove(); }
      b.textContent = "Copiado ✓"; setTimeout(() => { b.textContent = "Copiar código do Pix"; }, 2500);
    };
    if (DEMO) document.getElementById("simula").onclick = () => { demoPago = true; liberou(); };
    else { paraVigia(); vigia = setInterval(confere, 5000); }
  } catch (e) {
    caixa.innerHTML = `<h2 id="pix-t">Não consegui gerar o Pix agora</h2><p>Me chama no WhatsApp que eu te mando a chave e libero teu mapa.</p><br>
      <div class="pilha">${fora(zap("Oi! Quero comprar meu mapa de ação. O Pix da página não gerou."), "Chamar no WhatsApp")}<button class="btn claro" id="denovo">Tentar de novo</button></div>${fecha}`; liga();
    document.getElementById("denovo").onclick = () => { caixa.close(); comprar(); };
  }
}
caixa.addEventListener("close", paraVigia);
// foi no banco pagar e voltou pra página: confere na hora
document.addEventListener("visibilitychange", () => { if (!document.hidden && mapa && !mapa.pago && !DEMO) LIGA.ver().then(m => { if (m?.pago) liberou(); }).catch(() => {}); });

// === BLOCO 6: COMEÇO ===
async function comecar() {
  const recado = (t, p, botoes) => { app.innerHTML = `<h1>${t}</h1><p class="lead">${p}</p><div class="pilha">${botoes}</div>`; };
  const semMapa = () => recado("Não achei esse mapa", "Confere se o link veio inteiro. Se continuar assim, me chama que eu te mando de novo.", fora(zap("Oi! O link do meu mapa de ação não abriu."), "Chamar no WhatsApp"));
  if (!DEMO && !CODIGO) return semMapa();
  try {
    mapa = await LIGA.ver(); if (!mapa) return semMapa();
    mapa.pago ? telaMapa(mapa) : telaPrevia(mapa);
  } catch (e) {
    recado("Teu mapa não carregou", "Pode ser a internet. Teu mapa está guardado, é só tentar de novo.", `<button class="btn" id="tenta">Tentar de novo</button>${fora(zap("Oi! O link do meu mapa de ação não carregou."), "Chamar no WhatsApp", "claro")}`);
    document.getElementById("tenta").onclick = () => { app.innerHTML = `<p class="lead">Carregando teu mapa…</p>`; comecar(); };
  }
}
comecar();
