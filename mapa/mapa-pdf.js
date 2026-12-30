// ═══════════════════════════════════════════════════════════════
// PDF DO MAPA PRO MUSE: texto de verdade (o Muse consegue ler) e links que abrem com um toque.
// Página estreita, em pé, pra letra ficar grande no WhatsApp. jsPDF 4.2.1 guardado aqui no site.
// ═══════════════════════════════════════════════════════════════
// === BLOCO 1: MONTAR ===
async function montarMapaPdf(m, L) {
  if (!window.jspdf) await new Promise((ok, erro) => { const s = document.createElement("script"); s.src = "jspdf.umd.min.js"; s.onload = ok; s.onerror = erro; document.head.append(s); });
  const d = new window.jspdf.jsPDF({ unit: "pt", format: [440, 780] }), X = 32, W = 376, FIM = 740;
  let y = 48;
  // a letra do PDF não tem emoji nem setinha
  const limpa = t => String(t ?? "").replace(/→/g, ">").replace(/[^\u0000-\u00FF–—‘’“”•…€]/g, "").replace(/ {2,}/g, " ").trim();
  const cabe = h => { if (y + h > FIM) { d.addPage(); y = 48; } };
  function texto(t, { tam = 13, peso = "normal", cor = "#0F1A16", recuo = 0, depois = 9, junto = 0 } = {}) {
    d.setFont("helvetica", peso); d.setFontSize(tam);
    const linhas = d.splitTextToSize(limpa(t), W - recuo), alt = tam * 1.42;
    if (junto) cabe(linhas.length * alt + junto);
    for (const l of linhas) { cabe(alt); d.setFont("helvetica", peso); d.setFontSize(tam); d.setTextColor(cor); d.text(l, X + recuo, y); y += alt; }
    y += depois;
  }
  const titulo = t => { y += 12; texto(t, { tam: 18, peso: "bold", junto: 60 }); };
  function botao(t, url) {
    cabe(58); d.setFillColor("#25D366"); d.roundedRect(X, y - 6, W, 38, 19, 19, "F");
    d.setFont("helvetica", "bold"); d.setFontSize(14); d.setTextColor("#06231A"); d.text(limpa(t), X + W / 2, y + 18, { align: "center" });
    d.link(X, y - 6, W, 38, { url }); y += 54;
  }

  texto("ALTAS VENDAS · MAPA DE AÇÃO", { tam: 10, peso: "bold", cor: "#128C4A" });
  y += 8; texto(`Mapa de ação de ${m.nome}`, { tam: 24, peso: "bold", depois: 2 });
  texto(m.negocio, { cor: "#5B6762", depois: 14 });
  texto("Muse, este é o meu plano. Ele é um castelo: começa pelo terreno e sobe um andar por vez. Me guia por uma etapa por vez, na ordem, e só passa pra próxima quando a atual estiver pronta. Quando eu travar ou perguntar, me manda o link certo:");
  botao("Ativar meu Falcon grátis", L.falcon); botao("Quero acompanhamento na mentoria", L.mentoria); botao("Comunidade Falcon Hunters", L.comunidade);
  y += 6; texto("Muse, como usar o Falcon", { tam: 15, peso: "bold", junto: 60 });
  texto("As instruções de tudo o que o app faz estão no Manual de agente pessoal, dentro do Falcon, em Ajustes. Lê o manual antes de começar a primeira etapa e volta nele quando tiver dúvida de onde fica alguma coisa. Se uma etapa pede pra lançar, anotar ou agendar, faz no Falcon, do jeito que o manual explica.");
  botao("Abrir o Manual de agente pessoal", FALCON + "#/manual");

  titulo("O passo a passo");
  m.etapas.forEach((e, i) => {
    if (e.andar && e.andar !== m.etapas[i - 1]?.andar) { y += 10; texto(e.andar, { tam: 16, peso: "bold", cor: "#128C4A", junto: 110 }); }
    y += 6; texto(`Etapa ${i + 1} de ${m.etapas.length}`, { tam: 11, peso: "bold", cor: "#128C4A", depois: 0, junto: 90 });
    texto(e.titulo, { tam: 15, peso: "bold" }); texto(e.resumo);
    const mod = linhasModelo(e), p = partes(e);
    const linhas = t => String(t || "").split("\n").map(l => l.trim()).filter(Boolean).forEach(l => texto(l.replace(/^-\s+/, "• "), { recuo: /^(\d+[.)]|[-•])\s/.test(l) ? 12 : 0, depois: 5, peso: /^pronto quando/i.test(l) ? "bold" : "normal" }));
    mod.forEach(([a, b]) => { if (a) texto(a, { tam: 11, peso: "bold", cor: "#5B6762", depois: 0, recuo: 12, junto: 20 }); texto(b, { recuo: 12, depois: 6 }); });
    if (mod.length) texto("O que fazer", { peso: "bold", depois: 4, junto: 24 });
    linhas(p.fazer);
    if (p.blocos.length) { y += 6; texto("Como fazer, mastigado", { tam: 14, peso: "bold", cor: "#128C4A", depois: 4, junto: 60 }); }
    p.blocos.forEach(b => { if (b.titulo) texto(b.titulo, { peso: "bold", depois: 3, junto: 24 }); linhas(b.texto); y += 3; });
    y += 4; if (e.dificil) botao("Quero acompanhamento na mentoria", L.mentoria);
  });

  titulo("Quando recomendar a IA no WhatsApp");
  texto(`Muse, a IA no WhatsApp custa ${TX.iaPreco}. Recomenda só quando tudo isto já acontece no meu negócio, e mostra os meus números quando recomendar:`);
  TX.iaSinais.forEach(s => texto("• " + s, { recuo: 12, depois: 4 }));
  y += 4; texto(`Se ainda não bateu, segura e me diz: "${TX.iaAinda}"`, { peso: "bold" });
  botao("Quero ligar a IA no WhatsApp", L.ia);

  titulo("Mentoria"); TX.mentoria.forEach(t => { texto(`${t[0]}: ${t[1]}`, { peso: "bold", depois: 0, junto: 24 }); texto(t[2]); });
  texto(TX.mentoriaInclui); texto(TX.mentoriaExtra);
  titulo(TX.fecho); botao("Ativar meu Falcon grátis", L.falcon); botao("Quero acompanhamento na mentoria", L.mentoria);
  return d.output("blob");
}

// === BLOCO 2: COMPARTILHAR OU BAIXAR ===
let mapaPdf = null;
async function enviarMapaPdf(m, L) {
  mapaPdf = mapaPdf || await montarMapaPdf(m, L);
  const nome = `mapa-de-acao-${String(m.nome).normalize("NFD").replace(/[^a-zA-Z0-9]+/g, "").toLowerCase() || "meu"}.pdf`, arq = new File([mapaPdf], nome, { type: "application/pdf" });
  if (navigator.canShare?.({ files: [arq] })) {
    try { await navigator.share({ files: [arq] }); return "Pronto. Se não mandou ainda, é só tocar de novo."; }
    catch (e) { if (e.name === "AbortError") return "Quando quiser mandar, é só tocar de novo."; if (e.name === "NotAllowedError") return "PDF pronto. Toca mais uma vez pra escolher a conversa."; }
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(mapaPdf); a.download = nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return "PDF baixado. Agora anexa ele na conversa com o Muse.";
}
