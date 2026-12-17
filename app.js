{
// ===== Configuração: troque aqui =====
const CONFIG = {
  // Atendentes do WhatsApp: 55 + DDD + número, só dígitos
  // "areas" = ids dos serviços em services.json que vão direto para essa pessoa
  contatos: [
    { nome: "Mateus Vitor", papel: "Empresas e marketing", numero: "5587981008973", areas: ["empresas"] },
    { nome: "João Barbosa", papel: "Casamentos e eventos", numero: "5587981395565", areas: ["casamentos", "eventos"] }
  ],
  instagram: "r3studio.pe",
  msgGeral: "Olá! Vim pelo site e gostaria de mais informações.",
  msgServico: s => `Olá! Vim pelo site e tenho interesse em: ${s}.`
};

const wa = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
const ig = `https://instagram.com/${CONFIG.instagram}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fone = n => n.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");

// Ícones
const P = {
  wa: '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  play: '<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const fillIcons = root => root.querySelectorAll("svg[data-icon]").forEach(s => s.outerHTML = icon(s.dataset.icon));

// ===== WhatsApp: escolhe o atendente =====
const dlg = document.getElementById("wa-dialog");
function abrirWA(msg) {
  document.getElementById("contatos").innerHTML = CONFIG.contatos.map(c => `
    <a href="${wa(c.numero, msg)}" target="_blank" rel="noopener">${icon("wa")}<span><b>${esc(c.nome)}</b><small>${esc(c.papel)} · ${fone(c.numero)}</small></span></a>`).join("");
  if (dlg.showModal) dlg.showModal(); else window.open(wa(CONFIG.contatos[0].numero, msg));
}
dlg.querySelector(".fechar").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
document.addEventListener("click", e => {
  const a = e.target.closest("[data-wa]");
  if (!a) return;
  e.preventDefault();
  abrirWA(a.dataset.msg || CONFIG.msgGeral);
});

fillIcons(document);
document.querySelectorAll("[data-wa]").forEach(a => a.href = wa(CONFIG.contatos[0].numero, CONFIG.msgGeral));
document.querySelectorAll("[data-ig]").forEach(a => a.href = ig);
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Serviços (services.json) =====
fetch("services.json").then(r => r.json()).then(list => {
  document.getElementById("services").innerHTML = list.map((s, i) => `
    <li class="reveal">
      <span class="n">${String(i + 1).padStart(2, "0")}</span>
      <div class="meio"><h3>${esc(s.nome)}</h3>${s.foto ? `<div class="thumb"><img src="${esc(s.foto)}" alt="" loading="lazy"></div>` : ""}</div>
      <p>${esc(s.descricao)}${s.preco ? ` <b>${esc(s.preco)}</b>` : ""}</p>
      ${(() => { const c = CONFIG.contatos.find(c => c.areas.includes(s.id)); const msg = CONFIG.msgServico(s.nome);
        return c ? `<a class="btn" href="${wa(c.numero, msg)}" target="_blank" rel="noopener">${icon("wa")}Falar com ${esc(c.nome.split(" ")[0])}</a>`
                 : `<a class="btn" data-wa data-msg="${esc(msg)}" href="${wa(CONFIG.contatos[0].numero, msg)}">${icon("wa")}Pedir orçamento</a>`; })()}
    </li>`).join("");
  document.getElementById("faixa").innerHTML = [...list, ...list].map(s => `<span>${esc(s.nome)}</span>`).join("");
  watch();
}).catch(() => {});

// ===== Trabalhos (gallery.json) =====
// Foto: {"src","alt","tag","wide","tall","pos"} · Vídeo: {"video","poster","alt","tag"} · Reel: {"reel","src","alt","tag"}
fetch("gallery.json").then(r => r.json()).then(list => {
  document.getElementById("gallery").innerHTML = list.map(f => {
    const cls = ["reveal", f.wide && "wide", f.tall && "tall"].filter(Boolean).join(" ");
    const pos = f.pos ? ` style="object-position:${esc(f.pos)}"` : "";
    const media = f.video
      ? `<video data-src="${esc(f.video)}" poster="${esc(f.poster)}" muted loop playsinline preload="none" aria-label="${esc(f.alt)}"></video>`
      : `<img src="${esc(f.src)}" alt="${esc(f.alt)}"${pos} loading="lazy" decoding="async" width="${f.w || 900}" height="${f.h || 1125}">`;
    const play = f.reel ? `<span class="play"><span>${icon("play")}Assistir no Instagram</span></span>` : "";
    return `<a class="${cls}" href="${esc(f.reel || ig)}" target="_blank" rel="noopener">${media}${play}${f.tag ? `<span class="tag">${esc(f.tag)}</span>` : ""}</a>`;
  }).join("");

  // Colunas em movimento do topo (fotos e capas, duplicadas para o loop)
  const capas = list.map(f => ({ src: f.poster || f.src, alt: f.alt })).filter(f => f.src);
  const metade = [capas.filter((_, i) => i % 2 === 0), capas.filter((_, i) => i % 2 === 1)];
  document.querySelectorAll(".reel .col").forEach((col, k) => {
    const itens = metade[k].length ? metade[k] : capas;
    col.innerHTML = [...itens, ...itens].map(c => `<figure><img src="${esc(c.src)}" alt="" decoding="async"></figure>`).join("");
  });
  // No celular a faixa mostra todas as capas numa linha só
  if (matchMedia("(max-width:900px)").matches) {
    document.querySelector(".reel .col").innerHTML = [...capas, ...capas].map(c => `<figure><img src="${esc(c.src)}" alt="" decoding="async"></figure>`).join("");
  }

  // Vídeos só carregam e tocam quando aparecem na tela
  const vo = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: "200px" }) : null;
  document.querySelectorAll(".gal video").forEach(v => vo ? vo.observe(v) : (v.src = v.dataset.src));
  watch();
}).catch(() => {});

// Topo ganha fundo ao rolar
const top = document.getElementById("top");
const onScroll = () => top.classList.toggle("cheio", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Entrada suave
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" }) : null;
function watch() {
  document.querySelectorAll(".reveal:not(.on)").forEach(el => io ? io.observe(el) : el.classList.add("on"));
}
watch();
}
