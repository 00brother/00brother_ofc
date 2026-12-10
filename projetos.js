/*
PAINEL DE PROJETOS — 00BROTHER
*/
const projetos = [
  {
    pessoa: "gabriel",
    titulo: "Fonsati Decor",
    descricao: "Site institucional e vitrine digital para estúdio de decoração e design de interiores, com navegação refinada, apresentação de ambientes e catálogo exclusivo.",
    imagem: "",
    link: "https://fonsati-decor.vercel.app",
    entregue: true
  },
  {
    pessoa: "benjamin",
    titulo: "Fonsati do Corte",
    descricao: "Plataforma digital moderna para barbearia profissional, destacando serviços especializados de corte e barba, atendimento personalizado e contato ágil.",
    imagem: "",
    link: "https://fonsati-do-corte.vercel.app/",
    entregue: true
  },
  {
    pessoa: "",
    titulo: "Conheça o Unidade Polo",
    descricao: "Portal institucional do Colégio Estadual Unidade Polo reunindo estrutura, história, números, avisos e informações sobre matrículas em um só lugar.",
    imagem: "",
    link: "https://unidade-polo-nine.vercel.app/",
    entregue: true
  },
  {
    pessoa: "",
    titulo: "PoloCoin",
    descricao: "Sistema escolar de recompensas, avaliações de alunos e pontuação PoloCoin.",
    imagem: "",
    link: "https://polo-coin-three.vercel.app/",
    entregue: true
  },
  {
    pessoa: "",
    titulo: "Pré-Conselho Escolar Digital",
    descricao: "Sistema digital de preenchimento, organização e arquivamento de fichas de pré-conselho de classe do Colégio Estadual Unidade Polo.",
    imagem: "",
    link: "https://sistema-escola-polo.vercel.app/",
    entregue: true
  },
  {
    pessoa: "benjamin",
    titulo: "Portfólio — Benjamin",
    tag: "Portfólio Pessoal",
    descricao: "Portfólio pessoal de Benjamin reunindo projetos desenvolvidos, habilidades Full Stack e soluções digitais criadas.",
    imagem: "",
    link: "https://portfolio-ddlc-n.vercel.app/",
    entregue: false
  },
  {
    pessoa: "gabriel",
    titulo: "Portfólio — Gabriel",
    tag: "Portfólio Pessoal",
    descricao: "Portfólio pessoal de Gabriel apresentando seus projetos front-end, interfaces modernas e trabalhos digitais.",
    imagem: "",
    link: "https://gabriel-ebon-ten.vercel.app/",
    entregue: false
  }
];

function projectCard(p) {
  const img = p.imagem 
    ? `<img class="project-image" src="${p.imagem}" alt="Prévia do projeto ${p.titulo}" loading="lazy">` 
    : `<div class="project-image project-image-placeholder" aria-label="Prévia do projeto">
         <div class="project-badge-icon">🌐</div>
         <span class="project-placeholder-text">${p.titulo}</span>
       </div>`;
  const link = p.link 
    ? `<a class="project-link" href="${p.link}" target="_blank" rel="noopener noreferrer">Visitar projeto ↗</a>` 
    : "";
  return `<article class="card project-card">
    ${img}
    <div class="project-content">
      <span class="tag">${p.tag || "Site Entregue"}</span>
      <h3>${p.titulo}</h3>
      <p>${p.descricao}</p>
      ${link}
    </div>
  </article>`;
}

if (typeof window !== "undefined") {
  window.projetos = projetos;
  window.projectCard = projectCard;
}

