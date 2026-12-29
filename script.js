"use strict";

/* ---------------------------------------------------------------------------
   Bilingual Portfolio — lógica da página
   - Alternância de idioma PT/EN com persistência em localStorage
   - Filtros de projetos por categoria
   - Diálogo de detalhes com o elemento nativo <dialog>
   Sem dependências: apenas HTML, CSS e JavaScript puro.
--------------------------------------------------------------------------- */

const STORAGE_KEY = "portfolio-language";
const SUPPORTED_LANGUAGES = ["pt", "en"];

/* Textos da interface. As chaves correspondem aos atributos data-i18n
   (conteúdo) e data-i18n-aria (aria-label) no index.html. */
const translations = {
  pt: {
    pageTitle: "Kauan Pedrosa — Portfólio",
    metaDescription: "Portfólio profissional bilíngue de Kauan Pedrosa.",
    skipLink: "Pular para o conteúdo",
    brandLabel: "Kauan Pedrosa — voltar ao início",
    navLabel: "Navegação principal",
    languageLabel: "Mudar idioma para inglês",
    navAbout: "Sobre",
    navProjects: "Projetos",
    navContact: "Contato",
    eyebrow: "KAUAN PEDROSA • DESENVOLVEDOR",
    heroTitle: "Construindo experiências<br><span>digitais funcionais.</span>",
    heroCopy: "Desenvolvimento web, integração de APIs e soluções com Python.",
    seeProjects: "Explorar projetos ↘",
    aboutLabel: "01 / SOBRE",
    aboutTitle: "Tecnologia com propósito.",
    aboutCopy:
      "Gosto de transformar ideias em soluções digitais claras, acessíveis e bem estruturadas. " +
      "Este espaço reúne projetos práticos e tecnologias que venho estudando.",
    projectsLabel: "02 / SELEÇÃO",
    projectsTitle: "Projetos em destaque",
    filtersLabel: "Filtrar projetos",
    all: "Todos",
    filterStatus: (count) =>
      count === 1 ? "1 projeto exibido." : `${count} projetos exibidos.`,
    p1Title: "Portfólio bilíngue",
    p1Copy: "Uma experiência responsiva com conteúdo em dois idiomas e navegação acessível.",
    p2Copy: "Interface para testar endpoints e inspecionar respostas HTTP.",
    p3Copy: "Pipeline simples para validar, tratar e persistir dados estruturados.",
    details: "Ver detalhes ↗",
    contactLabel: "03 / CONTATO",
    contactTitle: "Vamos construir algo?",
    contactCopy: "Entre em contato para conversar sobre oportunidades e projetos.",
    footer: "Feito com HTML, CSS e JavaScript.",
    closeLabel: "Fechar",
  },
  en: {
    pageTitle: "Kauan Pedrosa — Portfolio",
    metaDescription: "Bilingual professional portfolio by Kauan Pedrosa.",
    skipLink: "Skip to content",
    brandLabel: "Kauan Pedrosa — back to top",
    navLabel: "Main navigation",
    languageLabel: "Switch language to Portuguese",
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",
    eyebrow: "KAUAN PEDROSA • DEVELOPER",
    heroTitle: "Building useful<br><span>digital experiences.</span>",
    heroCopy: "Web development, API integration and Python solutions.",
    seeProjects: "Explore projects ↘",
    aboutLabel: "01 / ABOUT",
    aboutTitle: "Technology with purpose.",
    aboutCopy:
      "I enjoy turning ideas into clear, accessible and well-structured digital solutions. " +
      "This space showcases practical projects and technologies I have been exploring.",
    projectsLabel: "02 / SELECTED WORK",
    projectsTitle: "Featured projects",
    filtersLabel: "Filter projects",
    all: "All",
    filterStatus: (count) =>
      count === 1 ? "1 project shown." : `${count} projects shown.`,
    p1Title: "Bilingual portfolio",
    p1Copy: "A responsive experience with two languages and accessible navigation.",
    p2Copy: "An interface to test endpoints and inspect HTTP responses.",
    p3Copy: "A simple pipeline to validate, process and persist structured data.",
    details: "View details ↗",
    contactLabel: "03 / CONTACT",
    contactTitle: "Let's build something.",
    contactCopy: "Get in touch to discuss opportunities and projects.",
    footer: "Built with HTML, CSS and JavaScript.",
    closeLabel: "Close",
  },
};

/* Conteúdo exibido no diálogo de detalhes, por idioma.
   A ordem corresponde ao atributo data-project dos botões no index.html. */
const projects = [
  {
    tech: "HTML · CSS · JavaScript",
    title: { pt: "Portfólio bilíngue", en: "Bilingual Portfolio" },
    description: {
      pt: "Portfólio responsivo em português e inglês, com persistência da preferência de idioma, filtros por categoria e detalhes de projeto acessíveis por teclado.",
      en: "Responsive bilingual portfolio with language preference persistence, category filters and keyboard-accessible project details.",
    },
  },
  {
    tech: "JavaScript · Fetch API · JSON",
    title: { pt: "API Explorer", en: "API Explorer" },
    description: {
      pt: "Interface interativa para explorar APIs, exibindo status HTTP, corpo da resposta e duração da requisição.",
      en: "Interactive API exploration interface displaying HTTP status, response payloads and request duration.",
    },
  },
  {
    tech: "Python · JSON · Regex · SQLite",
    title: { pt: "Python Pipeline", en: "Python Pipeline" },
    description: {
      pt: "Pipeline de dados que lê entrada JSON, valida identificadores e armazena registros em SQLite tratando duplicidades.",
      en: "Data pipeline that parses JSON input, validates identifiers and stores records in SQLite while handling duplicates.",
    },
  },
];

/* --- Persistência da preferência de idioma --------------------------------
   O acesso ao localStorage pode falhar (ex.: navegação privada ou bloqueio
   de cookies/armazenamento); nesses casos a página segue funcionando, só
   não lembra a preferência entre visitas. */
function loadLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : "pt";
  } catch {
    return "pt";
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    /* Preferência não persistida; a troca vale para esta visita. */
  }
}

let lang = loadLanguage();
let activeFilter = "all";

const languageToggle = document.querySelector("#language-toggle");
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");
const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogTech = document.querySelector("#dialog-tech");
const dialogDescription = document.querySelector("#dialog-description");

function applyLanguage() {
  const texts = translations[lang];

  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.title = texts.pageTitle;
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", texts.metaDescription);

  // Os textos são constantes internas deste arquivo (sem entrada do usuário),
  // por isso innerHTML é seguro aqui e permite a quebra de linha do título.
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = texts[element.dataset.i18n];
    if (typeof value === "string") element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = texts[element.dataset.i18nAria];
    if (typeof value === "string") element.setAttribute("aria-label", value);
  });

  languageToggle.textContent = lang === "pt" ? "EN" : "PT";
  announceFilterResult();
}

function announceFilterResult() {
  const visible = [...projectCards].filter((card) => !card.hidden).length;
  filterStatus.textContent = translations[lang].filterStatus(visible);
}

function applyFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  projectCards.forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
  announceFilterResult();
}

languageToggle.addEventListener("click", () => {
  lang = lang === "pt" ? "en" : "pt";
  saveLanguage(lang);
  applyLanguage();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

/* Diálogo de detalhes: showModal() traz foco preso no diálogo, fechamento
   com Esc e retorno do foco ao botão que o abriu, nativamente. */
document.querySelectorAll(".details").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[Number(button.dataset.project)];
    if (!project) return;
    dialogTitle.textContent = project.title[lang];
    dialogTech.textContent = project.tech;
    dialogDescription.textContent = project.description[lang];
    dialog.showModal();
  });
});

document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());

// Clique no fundo (backdrop) também fecha o diálogo.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#year").textContent = new Date().getFullYear();

applyFilter(activeFilter);
applyLanguage();
