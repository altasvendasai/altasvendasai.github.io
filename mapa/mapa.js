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
  ver: async () => ({ nome: EXEMPLO.nome, negocio: EXEMPLO.negocio, pago: demoPago, etapas: demoPago ? EXEMPLO.etapas : EXEMPLO.etapas.map(e => ({ titulo: e.titulo, previa: metade(e.resumo) })) }),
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
const contraste = aberto => `<section class="sec escura"><h2>${esc(TX.contraste)}</h2>
  <details${aberto ? " open" : ""}><summary>${esc(TX.pergunta)}</summary><div class="resp">${paragrafos(TX.resposta)}</div></details></section>`;
const topo = (sobre, titulo) => `<p class="negocio">${esc(sobre)}</p><h1>${esc(titulo)}</h1>`;

// === BLOCO 3: ANTES DA COMPRA ===
function telaPrevia(m) {
  app.innerHTML = `${topo(m.negocio, `${m.nome}, teu mapa de ação ficou pronto`)}
  <p class="aviso">${esc(TX.aviso)}</p>
  <section class="sec"><h2>A prévia do teu mapa</h2>
    <ol class="etapas">${m.etapas.map((e, i) => `<li class="etapa"><span class="n">Etapa ${i + 1} de ${m.etapas.length}</span><h3>${esc(e.titulo)}</h3>
      <p class="corte">${esc(e.previa)}…</p><p class="trava">🔒 Abre depois da compra</p></li>`).join("")}</ol></section>
  ${contraste(false)}
  <section class="sec oferta" id="oferta"><h2>Mapa de ação completo</h2><p class="preco">R$ ${PRECO}</p>
    <div class="bonus"><b>+ Bônus: ${esc(TX.bonus)}</b><span>${esc(TX.bonusDepois)}</span><span>${esc(TX.bonusSo)}</span></div>
    <h3>O que tu recebe no Falcon grátis</h3>
    <ul class="recebe">${TX.recebe.map(r => `<li>${esc(r[0])}${r[1] ? `<small>${esc(r[1])}</small>` : ""}</li>`).join("")}</ul>
    <button class="btn" id="comprar">Quero meu mapa + Falcon grátis →</button>
    <p class="nota">Pagamento por Pix. O passo a passo abre nesta mesma página.</p></section>`;
  document.getElementById("comprar").onclick = comprar;
}

// === BLOCO 4: DEPOIS DA COMPRA ===
const LINKS = m => ({ falcon: FALCON, comunidade: FALCON,
  mentoria: zap(`Oi! Comprei o mapa de ação${m.negocio && !DEMO ? ` (${m.negocio})` : ""} e quero saber da mentoria.`), ia: zap("Oi! Comprei o mapa de ação e quero ligar a IA no meu WhatsApp.") });
function telaMapa(m) {
  const L = LINKS(m);
  app.innerHTML = `${topo(m.negocio, `${m.nome}, teu mapa está liberado`)}
  <div class="pilha">${fora(L.falcon, "Ativar meu Falcon grátis")}<button class="btn escuro" id="muse">Compartilhar com o Muse</button></div>
  <p class="nota" id="muse-nota" role="status">Gera um PDF do mapa pra tu mandar no WhatsApp do Muse.</p>
  ${contraste(true)}
  <section class="sec"><h2>Teu passo a passo</h2>
    <ol class="etapas">${m.etapas.map((e, i) => `<li class="etapa"><span class="n">Etapa ${i + 1} de ${m.etapas.length}</span><h3>${esc(e.titulo)}</h3>
      <p>${esc(e.resumo)}</p><div class="passo">${passoHtml(e.completo)}</div>
      ${e.dificil ? `<a class="btn claro" href="#mentoria">Quero acompanhamento na mentoria</a>` : ""}</li>`).join("")}</ol></section>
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
