const user = {
  email: "Prime Cortes",
  plan: (window.ACCESS && window.ACCESS.plan) || "Acesso Restrito",
  lifetime: true,
  memberSince: "10/09/2025"
};

const emailEl = document.getElementById("user-email");
const planEl = document.getElementById("plan-chip");
const lifeEl = document.getElementById("lifetime-chip");
const accessEl = document.getElementById("access-desc");
if (emailEl) emailEl.textContent = user.email;
if (planEl) planEl.textContent = user.plan;
if (lifeEl) lifeEl.textContent = user.lifetime ? "VITALÍCIO" : "Padrão";
if (accessEl) accessEl.textContent = user.lifetime ? "Acesso Vitalício · Sem expiração!" : "Acesso ativo";

function toAbsoluteCheckout(u){
  if (!u) return "#";
  const t = String(u).trim();
  if (/^(https?:|mailto:|tel:)/i.test(t)) return t;
  if (t.startsWith("//")) return "https:" + t;
  return "https://" + t.replace(/^\/+/, "");
}


const images = [
  "assets/imagens-200833.png","assets/imagens-200834.png","assets/imagens-200835.png","assets/imagens-200836.png","assets/imagens-200837.png",
  "assets/imagens-200838.png","assets/imagens-200840.png","assets/imagens-200841.png","assets/imagens-200842.png","assets/imagens-200844.png",
  "assets/imagens-200846.png","assets/imagens-200848.png","assets/imagens-200849.png","assets/imagens-200850.png","assets/imagens-200852.png",
  "assets/imagens-200853.png","assets/imagens-200854.png","assets/imagens-200855.png","assets/imagens-200857.png","assets/imagens-202117.png"
];

const sampleTitles = [
  "SIMPSONS",
  "TODO MUNDO ODEIA O CHRIS",
  "FILMES SÉRIES",
  "FAMILY GUY",
  "RICK AND MORTY",
  "LIFESTYLE",
  "Aviações",
  "Mulheres Academia",
  "Motivacionais",
  "Ruyter",
  "Pablo Marçal",
  "Comedia",
  "Memes",
  "Futebol",
  "Vídeos Satisfatórios",
  "Podcasts Gerais",
  "Achadinhos Shopee",
  "Animas Selvagens",
  "Travel Vibes",
  "Vídeos Minimalistas"
];

const images2 = [
  "assets/pack2/imagens-190031.png","assets/pack2/imagens-190032.png","assets/pack2/imagens-190033.png","assets/pack2/imagens-190035.png","assets/pack2/imagens-190036.png",
  "assets/pack2/imagens-190037.png","assets/pack2/imagens-190038.png","assets/pack2/imagens-190039.png","assets/pack2/imagens-190040.png","assets/pack2/imagens-190041.png",
  "assets/pack2/imagens-190155.png","assets/pack2/imagens-190156.png","assets/pack2/imagens-190158.png","assets/pack2/imagens-190301.png","assets/pack2/imagens-190305.png",
  "assets/pack2/imagens-190310.png","assets/pack2/imagens-190440.png","assets/pack2/imagens-190444.png","assets/pack2/imagens-190445.png","assets/pack2/imagens-190450.png"
];

const sampleTitles2 = [
  "Life Style Neve",
  "Life Style Milionário",
  "Carros de Luxo",
  "Virais Brasil",
  "Pablo Marçal",
  "Vídeos Coringa",
  "Memes Futebol",
  "Cortes PodPah",
  "Inteligência LTDA",
  "Groselha Talk",
  "Vídeos Finanças",
  "Batalha de Rima",
  "Desenho Bíblicos",
  "Vídeos de Terror",
  "Mulheres Empoderadas",
  "Efeitos Sonoros",
  "Filmes e Series",
  "Cortes Animes",
  "Pack de Transições",
  "Pack de Backgrounds"
];

const links1 = {
  "SIMPSONS": "https://drive.google.com/drive/folders/1Vw_JULDFiRAbxVWSbsHk1PDU9oLJFDJRtu",
  "TODO MUNDO ODEIA O CHRIS": "https://drive.google.com/drive/folders/1po2RnAb_dYodI-B9Q-a4jaCX0JnnTyqO?usp=sharing",
  "FILMES SÉRIES": "https://drive.google.com/drive/folders/1zFqnl8-JC2fqkvYRXInrMlThRdQKkNjf",
  "FAMILY GUY": "https://drive.google.com/drive/folders/1uRSpyu-YXYZ5yiTl0vvXMWFeUqW3eQjX",
  "RICK AND MORTY": "https://drive.google.com/drive/folders/1zi5IHRDZWvrNqkEGBPcOouCzPPWBlSe5",
  "LIFESTYLE": "https://drive.google.com/drive/folders/1kSgBjFgt3-MMp9C2RIjwghD8f5AfnRHb",
  "Aviações": "https://drive.google.com/drive/folders/1NOz7XX6GSbWcXmhooGAUW2RZ8VP3twSY",
  "Mulheres Academia": "https://drive.google.com/drive/folders/1wNIXX-U94etbmyTLGRR5BxYsV7KhmIs2",
  "Motivacionais": "https://drive.google.com/drive/folders/1S2-3PwnyoE01d_n8Cbil0JJz8rp6G6HC",
  "Ruyter": "https://drive.google.com/drive/folders/1a_tJSQQfxdmuGApIxAYodinpNdseZ4Dk",
  "Pablo Marçal": "https://drive.google.com/drive/folders/1ev4LuOLtJEbMPPXXE8XijmGmtpjHPLMD",
  "Comedia": "https://drive.google.com/drive/folders/1QdZB0OMJpurZcKR4o0pqxDYAX3fXWUCd",
  "Memes": "https://drive.google.com/drive/folders/1N2WFcZP9lk-_aXrneVNRWixbalX0v5WI",
  "Futebol": "https://drive.google.com/drive/folders/1Avjffc-DYcGwwVRL4y-Ng8eajUGchX3R",
  "Vídeos Satisfatórios": "https://drive.google.com/drive/folders/1LX_Zfm-GsbVk2IAwI0uAoMQl5xJQYHcY",
  "Achadinhos Shopee": "https://drive.google.com/drive/folders/1M0hTxD_l1ZehVWRQHPUQfpAqKQdOdj2h",
  "Animas Selvagens": "https://drive.google.com/drive/folders/1haRb7RScclbO9yxebenkbVfD25M0dA92",
  "Travel Vibes": "https://drive.google.com/drive/folders/1FZKbL-bNBUscTKv-nNHG9lGCpwehW1Cc",
  "Vídeos Minimalistas": "https://drive.google.com/drive/folders/1kDzYdGcwFkTiEq-HNaRz1STSMIuU3qG4"
};

const podcastsLinks = [
  { name: "Cortes Cariani Tv", url: "https://drive.google.com/drive/folders/19vA617makWx1G0peRzlQ6HTBmh7amy0A" },
  { name: "Cortes Ticaracaticast", url: "https://drive.google.com/drive/folders/1IuuUcFOdA_uCShkqQ210CQQ3GpL9AFLS" },
  { name: "Cortes Flow Podcast", url: "https://drive.google.com/drive/folders/1rtXdC6dSFQTurSuIqUL5JOhozxTip-Ui" },
  { name: "Cortes Joel Jota", url: "https://drive.google.com/drive/folders/11etfVJ6rLmeAvebM-iO8I-8reh00IKhQ" },
  { name: "Cortes Pod Pah", url: "https://drive.google.com/drive/folders/1r_yG3WMnHZ7vCXdmOUwmtW0vxInTx7lD" },
  { name: "Cortes Primo Cast", url: "https://drive.google.com/drive/folders/1LXKwD1QMNqPOIml1_kc4GQOQfBKjDMfe" },
  { name: "Cortes PodDelas", url: "https://drive.google.com/drive/folders/1PyWdjEsdK4odUZKL0jVYLFZKrY2dM6WG" }
];

function showModal(title, links) {
  const backdrop = document.getElementById("modal-backdrop");
  const modal = document.getElementById("modal");
  const linksEl = document.getElementById("modal-links");
  const titleEl = document.getElementById("modal-title");
  titleEl.textContent = title;
  linksEl.innerHTML = "";
  links.forEach(l => {
    const a = document.createElement("a");
    a.href = l.url; a.target = "_blank"; a.rel = "noopener"; a.className = "modal-link"; a.textContent = l.name;
    linksEl.appendChild(a);
  });
  backdrop.hidden = false; modal.hidden = false;
}

const closeBtn = document.getElementById("modal-close");
const backdropEl = document.getElementById("modal-backdrop");
function closeModal(){ backdropEl.hidden = true; document.getElementById("modal").hidden = true }
if (closeBtn) closeBtn.addEventListener("click", closeModal);
if (backdropEl) backdropEl.addEventListener("click", closeModal);

const secondSingles = {
  "Life Style Neve": "https://drive.google.com/drive/folders/1-D5gAwzatBw_HCLlUniojw-zuMMJpXdE",
  "Carros de Luxo": "https://drive.google.com/drive/folders/1S_VJ2nNAUlOWqxQIQI_-HRjLIGEF7oPF",
  "Vídeos Coringa": "https://drive.google.com/drive/folders/1_Oe-SrtV2N7PedVI1NZ2iA166qsjYAGu",
  "Memes Futebol": "https://drive.google.com/drive/folders/1ih6kVFQucMvAkFqaYw6wgvp6BKYBOfbU",
  "Cortes PodPah": "https://drive.google.com/drive/folders/1FcpDr08bhicb3g1bCQngugctCiGeQuPs",
  "Inteligência LTDA": "https://drive.google.com/drive/folders/1n1F7Or7ztvpGrSxqbJt6rl5-T4cxEddc",
  "Groselha Talk": "https://drive.google.com/drive/folders/1zY8SEbn2hzdBusX89YEb43WfWxQ-zOq9",
  "Vídeos Finanças": "https://drive.google.com/drive/folders/1y7sPwA4OL6Hbr70Qn6fwBb-lhErWZTF0",
  "Desenho Bíblicos": "https://drive.google.com/drive/folders/1Ft3IhCGFl27P-RXLq9G-0brCU3LbAri9",
  "Mulheres Empoderadas": "https://drive.google.com/drive/folders/1zdsWqV7FvjZ-tdeA9wo5VlsBYxhHTy9e",
  "Efeitos Sonoros": "https://drive.google.com/drive/folders/1v-lNcX0UtZ8M5zAFwCexVmaKvgku4sJS",
  "Cortes Animes": "https://drive.google.com/drive/folders/19bzH4Z0Yqx0_MLfQPnOtdLaV9h0MnMdJ",
  "Pack de Transições": "https://drive.google.com/drive/folders/1bZ2l1_a8vsSDvRMMCxxLp3B3pUYW_xaB",
  "Pack de Backgrounds": "https://drive.google.com/drive/folders/1M1GBvKYjnFJTB7sUMBmPER1npYcCiz_k"
};

const secondMulti = {
  "Life Style Milionário": [
    { name: "PACK 01", url: "https://drive.google.com/drive/folders/1grtxUjOfWAUYEL1Te91adyPeXwkad3A4" },
    { name: "PACK 02", url: "https://drive.google.com/drive/folders/1GvtQ38kvCp_VHVUHxY9dgrl3vLQ05Uw-" },
    { name: "PACK 03", url: "https://drive.google.com/drive/folders/1Hi7GrFXrpNwu9WW4B5-pBi6d8TMtaiVk" },
    { name: "PACK 04", url: "https://drive.google.com/drive/folders/1YdNOjmAwmjT2ZXO8UjLpRQexKGFu5Zbe" }
  ],
  "Pablo Marçal": [
    { name: "Pack 01", url: "https://drive.google.com/drive/folders/1JHKzg0jS8X-lkmY6jTWWDOhZL1k0xBqS" },
    { name: "Pack 02", url: "https://drive.google.com/drive/folders/1RqNvEhelljZYgSe3VLAvbgv2rCDekD8s" },
    { name: "Pack 03", url: "https://drive.google.com/drive/folders/13r3qhf_lV04GjF5xkjJvDz2UmalYZES7" },
    { name: "Pack 04", url: "https://drive.google.com/drive/folders/1woiQMrGWaJ7oSCrkw8pJ0kMuUiqPPTlO" },
    { name: "Pack 05", url: "https://drive.google.com/drive/folders/1QHPegPR_ishISziAXOqtDHTaLbwQq_Qr" },
    { name: "Pack 06", url: "https://drive.google.com/drive/folders/1Nwvt7tZv7Pq3KtMwT3m1EZWx4NdABmj_" }
  ],
  "Vídeos de Terror": [
    { name: "PACK 01", url: "https://drive.google.com/drive/folders/1PemYgLofw9FBoAxagAs9n3qYKQT6k6JJ" },
    { name: "PACK 02", url: "https://drive.google.com/drive/folders/1PemYgLofw9FBoAxagAs9n3qYKQT6k6JJ" },
    { name: "PACK 03", url: "https://drive.google.com/drive/folders/1SxfxdmLBNkMQPlo8dOnr6_AMbN4WZj8l" }
  ],
  "Filmes e Series": [
    { name: "PACK 01", url: "https://drive.google.com/drive/folders/1UGV4RaqM5ViKHTNtyPxUFEGuuR_45C2m" },
    { name: "PACK 02", url: "https://drive.google.com/drive/folders/17iYD4iHJAPszF0eGDjR2iLcRMxuorzRt" },
    { name: "PACK 03", url: "https://drive.google.com/drive/folders/1T5rnVaSTFuygrZG63YwhmauVikTWv2nt" },
    { name: "PACK 04", url: "https://drive.google.com/drive/folders/17iYD4iHJAPszF0eGDjR2iLcRMxuorzRt" }
  ],
  "Virais Brasil": [
    { name: "Loud Coringa", url: "https://drive.google.com/drive/folders/1ACn15uJ1H3ydfiocSGeWxYDegq7gqlVM" },
    { name: "Renato Cariani", url: "https://drive.google.com/drive/folders/1nZJujcAInfCETttjydIoN8Ar4EUBc6FM" },
    { name: "Ruyter", url: "https://drive.google.com/drive/folders/1qf3_0HWZRiPdH3S70RTAMHYtasT7tVfg" },
    { name: "Boca de 09", url: "https://drive.google.com/drive/folders/14dYJmhz6mexzGENjEQmmnNhO62FPjS5n" },
    { name: "Toninho Tornado", url: "https://drive.google.com/drive/folders/1puvUIvdXNWtn_jE5xjESDS_ItUInSt9k" },
    { name: "Deive Leonardo", url: "https://drive.google.com/drive/folders/1zSMXnm7j9AqHmCceZa1euTNNn13aQpqc" },
    { name: "André Valadão", url: "https://drive.google.com/drive/folders/1TaoRmddtLpGGsOqYa7LciBzIKkB5r-Nm" },
    { name: "El Professor", url: "https://drive.google.com/drive/folders/1bV7qsJBexpkQNctzepf7PWimBPYhjkdP" },
    { name: "Toguro", url: "https://drive.google.com/drive/folders/1VxNzXcD5XKzWxcPdnDHc2Nfe0KQ3yAeL" }
  ]
};

const thirdSingles = {
  "Ações policiais": "https://drive.google.com/drive/folders/1NhLTvhaLmwZ8zUTHfISzXlGPR_5YZcbN",
  "ASMR Vídeo": "https://drive.google.com/drive/folders/14x-pd4GSymw8mCDYwW83rLD8QJE-h6oU",
  "Marcenaria Consertos": "https://drive.google.com/drive/folders/1HBTmq_nvlR26xKz3V5hil7oSRRy8NST2",
  "Ladroes se dando MAL": "https://drive.google.com/drive/folders/1tt5GaAKdfoRBUg0j2eCxMc-IrzC2yQWD",
  "Espinhas Satisfatório": "https://drive.google.com/drive/folders/1AADvpaQipjvkQVnNX_pOVxlXSkpua18R",
  "FAILED Vídeos": "https://drive.google.com/drive/folders/1Gx3humuS7_WrH_l3m3gXi0TOUvDLqhwk",
  "Limpeza": "https://drive.google.com/drive/folders/1HwCv_Jb5bu6Nc-bOovUFbj-qkbqILNtU",
  "IA": "https://drive.google.com/drive/folders/1YOg6I8VkKEAn156xTUGjGjatOCTwVquQ",
  "Desenhos": "https://drive.google.com/drive/folders/1IZoAwDENj7S1jij88p4b5w-rYE64ee5w",
  "Carros Caminhões": "https://drive.google.com/drive/folders/1nWhM0hEJQdYFdSRyflLEH2GO94rVp8tL",
  "Insetos": "https://drive.google.com/drive/folders/1p7DAoL1MnqqV_b8gR951WL1-HjsgLLm0",
  "Casas de Luxo": "https://drive.google.com/drive/folders/1b3zz-fXFz7WYLu4LgpWNkvLoVR9b_Cu9",
  "OLD Money": "https://drive.google.com/drive/folders/1H_-uxji61HXAm6RPFXV-ygyg9-jwO2IB?usp=sharing",
  "Saúde": "https://drive.google.com/drive/folders/1y4yXDTWCmqtVboYZdT5GmFoWXUvMKHrL",
  "Parkuor": "https://drive.google.com/drive/folders/1KvNMXUwRAi8s_cEkQ6P-Z6MjPWSeLDjr",
  "Operação Fronteira": "https://drive.google.com/drive/folders/1V9nMkf22nE0kHjNhybJU0ABkxs0LrcK4?usp=sharing"
};

const thirdMulti = {
  "Vídeos Religiosos": [
    { name: "Antigos", url: "https://drive.google.com/drive/folders/15lE92DP_CrMNn9Ln_4IKQhizgkNUP5uq" },
    { name: "Atualizado", url: "https://drive.google.com/drive/folders/1k3lEbj4nq-dZ_EMFMEFtWmy0S4f6ngnt" }
  ]
};

const planFlag = user.plan;
const unlock = planFlag === "Premium"
  ? { cards: true, pack2: true, pack3: true, tiktok: true }
  : planFlag === "Básico"
  ? { cards: true, pack2: false, pack3: false, tiktok: false }
  : { cards: false, pack2: false, pack3: false, tiktok: false };

const cards = images.map((src, i) => {
  const title = sampleTitles[i] || `PACK ${2025} - ${i+1}`;
  return {
    title,
    unlocked: !!unlock.cards,
    image: src,
    href: links1[title] || "#"
  };
});

const cards2 = images2.map((src, i) => ({
  title: sampleTitles2[i] || `PACK VIRAL ${2025} - ${i+1}`,
  unlocked: !!unlock.pack2,
  image: src,
  href: "#"
}));

const images3 = [
  "assets/pack3/imagens-200654.png","assets/pack3/imagens-200659.png","assets/pack3/imagens-200660.png","assets/pack3/imagens-200661.png","assets/pack3/imagens-200662.png",
  "assets/pack3/imagens-200663.png","assets/pack3/imagens-200664.png","assets/pack3/imagens-200665.png","assets/pack3/imagens-200666.png","assets/pack3/imagens-200667.png",
  "assets/pack3/imagens-200668.png","assets/pack3/imagens-200676.png","assets/pack3/imagens-200691.png","assets/pack3/imagens-200694.png","assets/pack3/imagens-200695.png",
  "assets/pack3/imagens-200697.png","assets/pack3/imagens-200698.png"
];

const sampleTitles3 = [
  "Ações policiais",
  "ASMR Vídeo",
  "Marcenaria Consertos",
  "Ladroes se dando MAL",
  "Espinhas Satisfatório",
  "FAILED Vídeos",
  "Limpeza",
  "IA",
  "Desenhos",
  "Carros Caminhões",
  "Insetos",
  "Casas de Luxo",
  "OLD Money",
  "Saúde",
  "Vídeos Religiosos",
  "Parkuor",
  "Operação Fronteira"
];

const cards3 = images3.map((src, i) => ({
  title: sampleTitles3[i] || `Pack 3 - ${i+1}`,
  unlocked: !!unlock.pack3,
  image: src,
  href: "#"
}));

const images4 = [
  "assets/tiktokcash/1.png",
  "assets/tiktokcash/2.png",
  "assets/tiktokcash/3.png",
  "assets/tiktokcash/4.png",
  "assets/tiktokcash/5.png",
  "assets/tiktokcash/6.png",
  "assets/tiktokcash/7.png"
];

const sampleTitles4 = [
  "Introdução - Tiktok Cash",
  "Nichos de Sucesso",
  "Escolhendo o nome - Tiktok Cash",
  "Marca d´Agua - Tiktok cash",
  "NARRAÇÃO ELEVEN LABS",
  "AQUECIMENTO DA CONTA",
  "BANCO DE IA’S"
];

const tiktokLinks = {
  "Introdução - Tiktok Cash": "https://youtu.be/pBusYoKpTVA?si=nSG02gdfoiAYDnar",
  "Nichos de Sucesso": "https://youtu.be/pYLtXTjOZL0",
  "Escolhendo o nome - Tiktok Cash": "https://youtu.be/ONAcoN6y5j0",
  "Marca d´Agua - Tiktok cash": "https://youtu.be/0fmUIux9W8o",
  "NARRAÇÃO ELEVEN LABS": "https://youtu.be/iOubsYybH7M",
  "AQUECIMENTO DA CONTA": "https://youtu.be/pCrUzXJ16SQ",
  "BANCO DE IA’S": "https://six-railway-7ec.notion.site/BANCO-DE-IA-S-128d05c518d280c992fff382eb3c0503"
};

const cards4 = images4.map((src, i) => ({
  title: sampleTitles4[i] || `TikTokCash - ${i+1}`,
  unlocked: !!unlock.tiktok,
  image: src,
  href: "#"
}));

const lockSVG = `
<svg class="lock" viewBox="0 0 24 24" fill="none">
  <rect x="5" y="10" width="14" height="10" rx="2" fill="#d9dcee" />
  <path d="M8 10V8a4 4 0 118 0v2" stroke="#d9dcee" stroke-width="2" stroke-linecap="round"/>
</svg>
`;

function renderCards(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  list.forEach(card => {
    const el = document.createElement("article");
    el.className = `card${card.unlocked ? "" : " locked"}`;

    const media = document.createElement("div");
    media.className = "card-media";
    media.style.backgroundImage = `url(${card.image})`;
    el.appendChild(media);
    if (!card.unlocked) {
      const badge = document.createElement("div");
      badge.className = "lock-badge";
      badge.innerHTML = lockSVG;
      el.appendChild(badge);
      const cta = document.createElement("div");
      cta.className = "locked-cta";
      const btn = document.createElement("button");
      btn.className = "unlock-btn";
      btn.textContent = "Liberar Acesso";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const u = (window.ACCESS && window.ACCESS.checkoutUrl) || "#";
        const abs = toAbsoluteCheckout(u);
        if (abs && abs !== "#") window.open(abs, "_blank");
      });
      cta.appendChild(btn);
      el.appendChild(cta);
    }

    const overlay = document.createElement("div");
    overlay.className = "card-overlay";

    const brand = document.createElement("div");
    brand.className = "overlay-title";
    brand.textContent = "CORTES";

    const sub = document.createElement("div");
    sub.className = "overlay-subtitle";
    sub.textContent = card.title;

  el.addEventListener("click", () => {
      if (!card.unlocked) return;
      const title = card.title;
      if (containerId === "cards") {
        if (title === "Podcasts Gerais") { showModal("Podcasts Gerais", podcastsLinks); return }
        if (card.href && card.href !== "#") window.open(card.href, "_blank");
        return;
      }
      if (containerId === "cards-pack2") {
        if (secondMulti[title]) { showModal(title, secondMulti[title]); return }
        const single = secondSingles[title];
        if (single) { window.open(single, "_blank"); }
        return;
      }
      if (containerId === "cards-pack3") {
        if (thirdMulti[title]) { showModal(title, thirdMulti[title]); return }
        const s2 = thirdSingles[title];
        if (s2) { window.open(s2, "_blank"); }
        return;
      }
      if (containerId === "cards-tiktokcash") {
        const url = tiktokLinks[title];
        if (url) { showModal(title, [{ name: "Abrir Vídeo", url }]); }
        return;
      }
    });

    overlay.appendChild(brand);
    overlay.appendChild(sub);

    
    el.appendChild(overlay);

    container.appendChild(el);
  });
}

renderCards(cards, "cards");
renderCards(cards2, "cards-pack2");
renderCards(cards3, "cards-pack3");
renderCards(cards4, "cards-tiktokcash");