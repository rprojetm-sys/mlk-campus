const CMS_ENDPOINT = "";

const fallbackData = {
  formations: [],
  actualites: [],
  faq: [],
  temoignages: [],
  statistiques: {
    "Nombre d'apprentis": "20",
    "Nombre de partenaires": "A venir",
    "Nombre de formations": "4",
    "Taux d'insertion": "Objectif 80 %"
  }
};

const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");

function setHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  header?.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
}

toggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) closeMenu();
});

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

function normalizeDomain(value) {
  const normalized = String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (normalized.includes("audio")) return "audiovisuel";
  if (normalized.includes("restauration") || normalized.includes("cuisine")) return "cuisine";
  return normalized;
}

function initDomainFilters() {
  const buttons = document.querySelectorAll("[data-domain-filter]");
  const cards = document.querySelectorAll("[data-formations] .career-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.domainFilter;

      buttons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");

      cards.forEach((card) => {
        const shouldShow = selected === "all" || card.dataset.domain === selected;
        card.classList.toggle("is-hidden", !shouldShow);
      });

      document.querySelector("[data-carousel] .career-track")?.scrollTo({ left: 0, behavior: "smooth" });
    });
  });
}

function initCarousel() {
  const carousel = document.querySelector("[data-carousel] .career-track");
  const prev = document.querySelector("[data-carousel-prev]");
  const next = document.querySelector("[data-carousel-next]");
  if (!carousel || !prev || !next) return;

  const scrollByCard = (direction) => {
    const card = carousel.querySelector(".career-card:not(.is-hidden)");
    const amount = card ? card.getBoundingClientRect().width + 18 : 360;
    carousel.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  prev.addEventListener("click", () => scrollByCard(-1));
  next.addEventListener("click", () => scrollByCard(1));
}

function imageForFormation(name, domainKey) {
  const normalized = String(name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (normalized.includes("monteur")) return "assets/mlk-metier-monteur.jpg";
  if (normalized.includes("technicien")) return "assets/mlk-metier-technicien.jpg";
  if (normalized.includes("cuisinier")) return "assets/mlk-metier-cuisinier.jpg";
  if (normalized.includes("polyvalent")) return "assets/mlk-metier-restauration.jpg";
  return domainKey === "cuisine" ? "assets/mlk-cuisine.jpg" : "assets/mlk-audiovisuel.jpg";
}

function initExclusiveAccordions() {
  document.querySelectorAll(".floating-accordion").forEach((group) => {
    group.querySelectorAll("details").forEach((detail) => {
      detail.addEventListener("toggle", () => {
        if (!detail.open) return;

        group.querySelectorAll("details").forEach((other) => {
          if (other !== detail) other.open = false;
        });
      });
    });
  });
}

function initVideoPlayers() {
  document.querySelectorAll("[data-video-frame]").forEach((frame) => {
    const video = frame.querySelector("[data-main-video]");
    const play = frame.querySelector("[data-video-play]");
    if (!video || !play) return;

    video.controls = false;

    play.addEventListener("click", async () => {
      video.controls = true;
      frame.classList.add("is-playing");
      try {
        await video.play();
      } catch {
        frame.classList.remove("is-playing");
        video.controls = false;
      }
    });

    video.addEventListener("play", () => {
      video.controls = true;
      frame.classList.add("is-playing");
    });
  });
}

const revealTargets = document.querySelectorAll(
  ".section-heading, .video-context, .video-shell, .metrics-grid article, .career-card, .section-media-card, .why-grid article, .timeline li, .conversion-card, .partner-grid article, .news-grid article, details"
);

revealTargets.forEach((element) => element.setAttribute("data-reveal", ""));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((element) => revealObserver.observe(element));

function valueFrom(row, keys) {
  const key = keys.find((candidate) => Object.prototype.hasOwnProperty.call(row, candidate));
  return key ? row[key] : "";
}

function renderFormations(formations) {
  if (!Array.isArray(formations) || formations.length === 0) return;

  const target = document.querySelector("[data-formations]");
  if (!target) return;

  const openFormations = formations.filter((formation) => {
    const nom = valueFrom(formation, ["Nom", "nom"]);
    const domaine = normalizeDomain(valueFrom(formation, ["Domaine", "domaine"]));
    const statut = valueFrom(formation, ["Statut", "statut"]);
    const isComingSoon = /venir|bientot|bientôt/i.test(`${nom} ${statut}`);
    return !isComingSoon && ["audiovisuel", "cuisine"].includes(domaine);
  });

  if (!openFormations.length) return;

  target.innerHTML = openFormations
    .map((formation, index) => {
      const nom = valueFrom(formation, ["Nom", "nom"]);
      const domaine = valueFrom(formation, ["Domaine", "domaine"]);
      const domainKey = normalizeDomain(domaine);
      const description = valueFrom(formation, ["Description", "description"]);
      const places = valueFrom(formation, ["Places disponibles", "placesDisponibles", "places"]);
      const image = imageForFormation(nom, domainKey);

      return `
        <article class="career-card" data-domain="${domainKey}">
          <img src="${image}" alt="">
          <div class="career-body">
            <span class="tag">${domainKey === "cuisine" ? "Cuisine" : domaine || "Formation"}</span>
            <h3>${nom}</h3>
            <p>${description}</p>
            <dl>
              <div><dt>Places</dt><dd>${places || "5"}</dd></div>
              <div><dt>Format</dt><dd>Présentiel</dd></div>
              <div><dt>Diplôme</dt><dd>Titre professionnel</dd></div>
            </dl>
            <a class="formation-link" href="mailto:contact@mlk-campus.fr?subject=Candidature%20${encodeURIComponent(nom)}">Candidater</a>
          </div>
        </article>
      `;
    })
    .join("");

  initDomainFilters();
  initCarousel();
}

function renderNews(actualites) {
  if (!Array.isArray(actualites) || actualites.length === 0) return;

  const target = document.querySelector("[data-news]");
  if (!target) return;

  const [featured, ...steps] = actualites;
  const featuredTitle = valueFrom(featured, ["Titre", "titre"]);
  const featuredDate = valueFrom(featured, ["Date", "date"]);
  const featuredDescription = valueFrom(featured, ["Description", "description"]);
  const fallbackSteps = steps.length ? steps : actualites.slice(0, 3);

  target.innerHTML = `
    <article class="launch-card launch-card-main">
      <span>${featuredDate || "Novembre 2026"}</span>
      <h3>${featuredTitle || "Première rentrée : 20 places, pas plus."}</h3>
      <p>${featuredDescription || "Quatre titres professionnels ouvrent en présentiel, avec 5 apprentis maximum par formation pour garantir un suivi réel."}</p>
      <a class="button button-primary" href="#candidature">Candidater</a>
    </article>
    <div class="launch-steps" aria-label="Jalons de lancement">
      ${fallbackSteps
        .slice(0, 3)
        .map((item, index) => {
          const titre = valueFrom(item, ["Titre", "titre"]);
          const description = valueFrom(item, ["Description", "description"]);
          return `<article><span>${String(index + 1).padStart(2, "0")}</span><h3>${titre}</h3><p>${description}</p></article>`;
        })
        .join("")}
    </div>
  `;
}

function renderFaq(faq) {
  if (!Array.isArray(faq) || faq.length === 0) return;

  const target = document.querySelector("[data-faq]");
  if (!target) return;

  target.innerHTML = faq
    .map((item, index) => {
      const question = valueFrom(item, ["Question", "question"]);
      const reponse = valueFrom(item, ["Reponse", "Réponse", "reponse"]);
      return `<details ${index === 0 ? "open" : ""}><summary>${question}</summary><p>${reponse}</p></details>`;
    })
    .join("");
}

function renderStats(statistiques) {
  if (!statistiques || Array.isArray(statistiques)) return;

  const target = document.querySelector("[data-stats]");
  if (!target) return;

  const items = [
    ["4", "formations ouvertes"],
    ["100 %", "présentiel"],
    ["0 EUR", "pour l'apprenant"],
    ["20", "places au lancement"]
  ];

  if (statistiques["Nombre d'apprentis"]) items[3][0] = statistiques["Nombre d'apprentis"];
  if (statistiques["Nombre de formations"]) items[0][0] = statistiques["Nombre de formations"];

  target.innerHTML = items.map(([number, label]) => `<article><strong>${number}</strong><span>${label}</span></article>`).join("");
}

async function loadCmsData() {
  if (!CMS_ENDPOINT) return fallbackData;

  const response = await fetch(CMS_ENDPOINT, { cache: "no-store" });
  if (!response.ok) throw new Error(`CMS response ${response.status}`);
  return response.json();
}

loadCmsData()
  .then((data) => {
    renderFormations(data.formations || data.Formations);
    renderNews(data.actualites || data["Actualités"] || data.Actualites);
    renderFaq(data.faq || data.FAQ);
    renderStats(data.statistiques || data.Statistiques);
  })
  .catch(() => {
    renderStats(fallbackData.statistiques);
  });

initDomainFilters();
initCarousel();
initExclusiveAccordions();
initVideoPlayers();
