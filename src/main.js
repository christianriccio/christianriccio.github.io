import "./styles.css";

const publications = [
  {
    id: "nca-2026",
    year: "2026",
    type: "conference",
    flagship: false,
    title: "From Cloud-Centric IoT Monitoring to Federated Edge Intelligence for Critical Asset Monitoring",
    authors: "Riccio, C., Iacono, M., Di Nardo, E., Di Rauso, F. V., Falso, R., Lapiello, F.",
    venue: "2026 24th IEEE International Symposium on Network Computing and Applications (NCA), pp. 325–334.",
    href: "https://doi.org/10.1109/NCA71379.2026.00050",
    doi: "10.1109/NCA71379.2026.00050",
    bibtex: `@inproceedings{riccio2026nca,
  author    = {Riccio, Christian and Iacono, Mauro and Di Nardo, Emanuel and Di Rauso, Flavia Valentina and Falso, Roberto and Lapiello, Fabrizio},
  title     = {From Cloud-Centric IoT Monitoring to Federated Edge Intelligence for Critical Asset Monitoring},
  booktitle = {2026 24th IEEE International Symposium on Network Computing and Applications (NCA)},
  pages     = {325--334},
  year      = {2026},
  doi       = {10.1109/NCA71379.2026.00050}
}`,
  },
  {
    id: "icpe-2026",
    year: "2026",
    type: "conference",
    flagship: false,
    title: "Quality Assessment and Privacy/Performance Trade-off in Information Systems",
    authors: "Iacono, M., Levit, Y., Mastroianni, M., Riccio, C., Viscardi, B.",
    venue: "Companion of the 17th ACM/SPEC International Conference on Performance Engineering (ICPE Companion '26), pp. 173–177.",
    href: "https://doi.org/10.1145/3777911.3800626",
    doi: "10.1145/3777911.3800626",
    bibtex: `@inproceedings{iacono2026icpe,
  author    = {Iacono, Mauro and Levit, Yuliia and Mastroianni, Michele and Riccio, Christian and Viscardi, Bruna},
  title     = {Quality Assessment and Privacy/Performance Trade-off in Information Systems},
  booktitle = {Companion of the 17th ACM/SPEC International Conference on Performance Engineering},
  pages     = {173--177},
  year      = {2026},
  doi       = {10.1145/3777911.3800626}
}`,
  },
  {
    id: "ecms-2026",
    year: "2026",
    type: "conference",
    flagship: false,
    title: "A Defensive Methodological Approach to Support Design Decisions under GDPR Constraints",
    authors: "Iacono, M., Mastroianni, M., Riccio, C., Viscardi, B.",
    venue: "Proceedings of the 40th ECMS International Conference on Modelling and Simulation, pp. 711–717.",
    href: "https://doi.org/10.7148/2026-0711",
    doi: "10.7148/2026-0711",
    bibtex: `@inproceedings{iacono2026ecms,
  author    = {Iacono, Mauro and Mastroianni, Michele and Riccio, Christian and Viscardi, Bruna},
  title     = {A Defensive Methodological Approach to Support Design Decisions under GDPR Constraints},
  booktitle = {Proceedings of the 40th ECMS International Conference on Modelling and Simulation},
  pages     = {711--717},
  year      = {2026},
  doi       = {10.7148/2026-0711}
}`,
  },
  {
    id: "iccsa-2026",
    year: "2026",
    type: "conference",
    flagship: false,
    title: "A TOPSIS-Based Approach to Evaluate Alternative Solutions for GDPR-Compliant Smart-City Services Implementation",
    authors: "Campanile, L., Iacono, M., Mastroianni, M., Riccio, C., Viscardi, B.",
    venue: "ICCSA 2025 Workshops, Lecture Notes in Computer Science, Vol. 15893, Springer, pp. 303–316.",
    href: "https://doi.org/10.1007/978-3-031-97645-2_20",
    doi: "10.1007/978-3-031-97645-2_20",
    bibtex: `@inproceedings{campanile2026iccsa,
  author    = {Campanile, Lelio and Iacono, Mauro and Mastroianni, Michele and Riccio, Christian and Viscardi, Bruna},
  title     = {A TOPSIS-Based Approach to Evaluate Alternative Solutions for GDPR-Compliant Smart-City Services Implementation},
  booktitle = {Computational Science and Its Applications -- ICCSA 2025 Workshops},
  series    = {Lecture Notes in Computer Science},
  volume    = {15893},
  pages     = {303--316},
  publisher = {Springer},
  year      = {2026},
  doi       = {10.1007/978-3-031-97645-2_20}
}`,
  },
  {
    id: "smartcomp-2026",
    year: "2026",
    type: "conference",
    flagship: true,
    title: "Privacy-preserving Agentic Reporting for IoT Asset Monitoring: A Preliminary Case Study",
    authors: "Riccio, C., Lapiello, F., Falso, R., Di Rauso, F. V., Di Nardo, E., Ciaramella, A., Iacono, M.",
    venue: "2026 IEEE International Conference on Smart Computing Workshops and Other Affiliated Events (SMARTCOMP Companion), pp. 397–399.",
    href: "https://doi.org/10.1109/SMARTCOMP-COMPANION70724.2026.00085",
    doi: "10.1109/SMARTCOMP-COMPANION70724.2026.00085",
    bibtex: `@inproceedings{riccio2026smartcomp,
  author    = {Riccio, Christian and Lapiello, Fabrizio and Falso, Roberto and Di Rauso, Flavia Valentina and Di Nardo, Emanuel and Ciaramella, Angelo and Iacono, Mauro},
  title     = {Privacy-preserving Agentic Reporting for IoT Asset Monitoring: A Preliminary Case Study},
  booktitle = {2026 IEEE International Conference on Smart Computing Workshops and Other Affiliated Events (SMARTCOMP Companion)},
  pages     = {397--399},
  year      = {2026},
  doi       = {10.1109/SMARTCOMP-COMPANION70724.2026.00085}
}`,
  },
  {
    id: "jhsn-2025",
    year: "2025",
    type: "journal",
    flagship: false,
    title: "A decision framework for early evaluation of privacy-by-design in information systems",
    authors: "Iacono, M., Mastroianni, M., Riccio, C., Viscardi, B.",
    venue: "Journal of High Speed Networks, Vol. 31(4), pp. 276–291.",
    href: "https://doi.org/10.1177/09266801251388374",
    doi: "10.1177/09266801251388374",
    bibtex: `@article{iacono2025jhsn,
  author  = {Iacono, Mauro and Mastroianni, Michele and Riccio, Christian and Viscardi, Bruna},
  title   = {A decision framework for early evaluation of privacy-by-design in information systems},
  journal = {Journal of High Speed Networks},
  volume  = {31},
  number  = {4},
  pages   = {276--291},
  year    = {2025},
  doi     = {10.1177/09266801251388374}
}`,
  },
  {
    id: "fi-2025",
    year: "2025",
    type: "journal",
    flagship: false,
    title: "A Framework for Data Lifecycle Model Selection",
    authors: "Iacono, M., Mastroianni, M., Riccio, C., Viscardi, B.",
    venue: "Future Internet, Vol. 17(9), Article 390.",
    href: "https://doi.org/10.3390/fi17090390",
    doi: "10.3390/fi17090390",
    bibtex: `@article{iacono2025fi,
  author  = {Iacono, Mauro and Mastroianni, Michele and Riccio, Christian and Viscardi, Bruna},
  title   = {A Framework for Data Lifecycle Model Selection},
  journal = {Future Internet},
  volume  = {17},
  number  = {9},
  pages   = {390},
  year    = {2025},
  doi     = {10.3390/fi17090390}
}`,
  },
  {
    id: "qualita-2025",
    year: "2025",
    type: "conference",
    flagship: false,
    title: "On the analysis of quality for data lifecycle models",
    authors: "Iacono, M., Mastroianni, M., Riccio, C., Viscardi, B.",
    venue: "QualITA 2025, CEUR Workshop Proceedings, Vol. 4080.",
    href: "https://ceur-ws.org/Vol-4080/paper5.pdf",
    doi: "",
    bibtex: `@inproceedings{iacono2025qualita,
  author    = {Iacono, Mauro and Mastroianni, Michele and Riccio, Christian and Viscardi, Bruna},
  title     = {On the analysis of quality for data lifecycle models},
  booktitle = {QualITA 2025: The Fourth Conference on System and Service Quality},
  series    = {CEUR Workshop Proceedings},
  volume    = {4080},
  year      = {2025},
  url       = {https://ceur-ws.org/Vol-4080/paper5.pdf}
}`,
  },
  {
    id: "ecms-2025-ahp",
    year: "2025",
    type: "conference",
    flagship: false,
    title: "A Blockchain/Cloud Privacy Performance Comparison Using AHP Methodology: A Smart Road Case Study",
    authors: "Iacono, M., Mastroianni, M., Riccio, C., Viscardi, B.",
    venue: "Proceedings of the Communications of the ECMS, Vol. 39, pp. 584–592.",
    href: "https://doi.org/10.7148/2025-0584",
    doi: "10.7148/2025-0584",
    bibtex: `@inproceedings{iacono2025ecmsahp,
  author    = {Iacono, Mauro and Mastroianni, Michele and Riccio, Christian and Viscardi, Bruna},
  title     = {A Blockchain/Cloud Privacy Performance Comparison Using AHP Methodology: A Smart Road Case Study},
  booktitle = {Proceedings of the Communications of the ECMS},
  volume    = {39},
  pages     = {584--592},
  year      = {2025},
  doi       = {10.7148/2025-0584}
}`,
  },
  {
    id: "ecms-2025-edge",
    year: "2025",
    type: "conference",
    flagship: false,
    title: "Performance Evaluation of an Edge–Blockchain Architecture for Smart City",
    authors: "Campanile, L., Iacono, M., Mastroianni, M., Riccio, C.",
    venue: "Proceedings of the Communications of the ECMS, Vol. 39, pp. 620–627.",
    href: "https://doi.org/10.7148/2025-0620",
    doi: "10.7148/2025-0620",
    bibtex: `@inproceedings{campanile2025ecms,
  author    = {Campanile, Lelio and Iacono, Mauro and Mastroianni, Michele and Riccio, Christian},
  title     = {Performance Evaluation of an Edge--Blockchain Architecture for Smart City},
  booktitle = {Proceedings of the Communications of the ECMS},
  volume    = {39},
  pages     = {620--627},
  year      = {2025},
  doi       = {10.7148/2025-0620}
}`,
  },
  {
    id: "mtits-2025",
    year: "2025",
    type: "conference",
    flagship: true,
    title: "Mobility-as-a-Service: A Dynamic Survey Tool for Data Collection",
    authors: "Riccio, C., Tinessa, F., Papola, A., Simonelli, F., Marzano, V., Pariota, L.",
    venue: "9th IEEE Conference on Models and Technologies for Intelligent Transportation Systems (MT-ITS), pp. 1–7.",
    href: "https://doi.org/10.1109/MT-ITS68460.2025.11223533",
    doi: "10.1109/MT-ITS68460.2025.11223533",
    bibtex: `@inproceedings{riccio2025mtits,
  author    = {Riccio, Christian and Tinessa, Fiore and Papola, Andrea and Simonelli, Fulvio and Marzano, Vittorio and Pariota, Luigi},
  title     = {Mobility-as-a-Service: A Dynamic Survey Tool for Data Collection},
  booktitle = {9th IEEE Conference on Models and Technologies for Intelligent Transportation Systems (MT-ITS)},
  pages     = {1--7},
  year      = {2025},
  doi       = {10.1109/MT-ITS68460.2025.11223533}
}`,
  },
  {
    id: "data-2024",
    year: "2024",
    type: "journal",
    flagship: true,
    title: "Training Datasets for Epilepsy Analysis: Preprocessing and Feature Extraction from Electroencephalography Time Series",
    authors: "Riccio, C., Martone, A., Zazzaro, G., Pavone, L.",
    venue: "Data, Vol. 9(5), Article 61.",
    href: "https://doi.org/10.3390/data9050061",
    doi: "10.3390/data9050061",
    bibtex: `@article{riccio2024data,
  author  = {Riccio, Christian and Martone, Antonio and Zazzaro, Gaetano and Pavone, Luigi},
  title   = {Training Datasets for Epilepsy Analysis: Preprocessing and Feature Extraction from Electroencephalography Time Series},
  journal = {Data},
  volume  = {9},
  number  = {5},
  pages   = {61},
  year    = {2024},
  doi     = {10.3390/data9050061}
}`,
  },
  {
    id: "neuri-2024",
    year: "2024",
    type: "journal",
    flagship: true,
    title: "Portability rules detection by Epilepsy Tracking META-Set Analysis",
    authors: "Riccio, C., Siciliano, R., Staiano, M., Longo, G., Pavone, L., Zazzaro, G.",
    venue: "Neuroscience Informatics, Vol. 4(3), Article 100168.",
    href: "https://doi.org/10.1016/j.neuri.2024.100168",
    doi: "10.1016/j.neuri.2024.100168",
    bibtex: `@article{riccio2024neuri,
  author  = {Riccio, Christian and Siciliano, Roberta and Staiano, Michele and Longo, Giuseppe and Pavone, Luigi and Zazzaro, Gaetano},
  title   = {Portability rules detection by Epilepsy Tracking META-Set Analysis},
  journal = {Neuroscience Informatics},
  volume  = {4},
  number  = {3},
  pages   = {100168},
  year    = {2024},
  doi     = {10.1016/j.neuri.2024.100168}
}`,
  },
  {
    id: "ifcs-2022",
    year: "2022",
    type: "conference",
    flagship: false,
    title: "Interpretable Multi-class Trees for Travel Choice Mode Analysis",
    authors: "Riccio, C., Papola, A., Staiano, M., Siciliano, R.",
    venue: "Classification and Data Science in the Digital Age, Porto, p. 199 (conference abstract).",
    href: "https://hdl.handle.net/11588/891111",
    doi: "",
    bibtex: `@inproceedings{riccio2022ifcs,
  author    = {Riccio, Christian and Papola, Andrea and Staiano, Michele and Siciliano, Roberta},
  title     = {Interpretable Multi-class Trees for Travel Choice Mode Analysis},
  booktitle = {Classification and Data Science in the Digital Age},
  pages     = {199},
  year      = {2022},
  url       = {https://hdl.handle.net/11588/891111}
}`,
  },
  {
    id: "zenodo-2024",
    year: "2024",
    type: "dataset",
    flagship: false,
    title: "Training Datasets for Epilepsy Analysis: Preprocessing and Feature Extraction from EEG Time Series",
    authors: "Riccio, C., Martone, A., Zazzaro, G., Pavone, L.",
    venue: "Zenodo, Version 1 (12 March 2024). 20 patient-level EEG feature tables and 1,080 extracted features.",
    href: "https://doi.org/10.5281/zenodo.10808054",
    doi: "10.5281/zenodo.10808054",
    bibtex: `@dataset{riccio2024zenodo,
  author    = {Riccio, Christian and Martone, Antonio and Zazzaro, Gaetano and Pavone, Luigi},
  title     = {Training Datasets for Epilepsy Analysis: Preprocessing and Feature Extraction from EEG Time Series},
  publisher = {Zenodo},
  year      = {2024},
  doi       = {10.5281/zenodo.10808054}
}`,
  },
  {
    id: "nemar-2026",
    year: "2026",
    type: "dataset",
    flagship: false,
    title: "Related dataset redistribution: processed EEG features derived from the Zenodo epilepsy dataset",
    authors: "Riccio, C., Martone, A., Zazzaro, G., Pavone, L.",
    venue: "NEMAR, Version 1.0.2 (16 October 2026).",
    href: "https://doi.org/10.82901/nemar.nm000388",
    doi: "10.82901/nemar.nm000388",
    bibtex: `@dataset{riccio2026nemar,
  author    = {Riccio, Christian and Martone, Antonio and Zazzaro, Gaetano and Pavone, Luigi},
  title     = {Processed EEG feature tables derived from Training Datasets for Epilepsy Analysis},
  publisher = {NEMAR},
  year      = {2026},
  doi       = {10.82901/nemar.nm000388}
}`,
  },
];

const toast = document.getElementById("toast");
const themeToggle = document.getElementById("theme-toggle");
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");
const flagshipRoot = document.getElementById("flagship-pubs");
const allRoot = document.getElementById("all-pubs");
const fullPubs = document.getElementById("full-pubs");
const togglePubs = document.getElementById("toggle-pubs");
const searchInput = document.getElementById("pub-search");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-on");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-on"), 1600);
}

async function copyText(value, successMessage) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(successMessage);
  } catch {
    showToast("Copy failed");
  }
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

function pubCard(item) {
  const article = document.createElement("article");
  article.className = "pub-card";
  article.dataset.type = item.type;
  article.dataset.search = `${item.title} ${item.authors} ${item.venue} ${item.year} ${item.doi}`.toLowerCase();

  const kicker = document.createElement("p");
  kicker.className = "kicker";
  kicker.textContent = `${item.year} · ${item.type === "dataset" ? "Open dataset" : item.type}`;

  const title = document.createElement("h3");
  title.textContent = item.title;

  const meta = document.createElement("p");
  meta.className = "pub-meta";
  meta.textContent = `${item.authors} ${item.venue}`;

  const actions = document.createElement("div");
  actions.className = "pub-actions";

  const link = document.createElement("a");
  link.href = item.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = item.doi ? `DOI ${item.doi} ↗` : "Open record ↗";
  if (item.doi) link.className = "doi-chip";

  const copyBtn = document.createElement("button");
  copyBtn.className = "btn btn-secondary btn-small";
  copyBtn.type = "button";
  copyBtn.textContent = "Copy BibTeX";
  copyBtn.addEventListener("click", async () => {
    await copyText(item.bibtex, "Copied");
    copyBtn.textContent = "Copied";
    window.setTimeout(() => {
      copyBtn.textContent = "Copy BibTeX";
    }, 1400);
  });

  actions.append(link, copyBtn);
  article.append(kicker, title, meta, actions);
  return article;
}

function renderPublications() {
  publications.filter((item) => item.flagship).forEach((item) => flagshipRoot.append(pubCard(item)));
  publications.forEach((item) => allRoot.append(pubCard(item)));
}

function applyFilters() {
  const query = (searchInput.value || "").trim().toLowerCase();
  const active = document.querySelector(".filter-btn.is-active")?.dataset.filter || "all";
  let visible = 0;
  allRoot.querySelectorAll(".pub-card").forEach((card) => {
    const matchesType = active === "all" || card.dataset.type === active;
    const matchesQuery = !query || card.dataset.search.includes(query);
    const show = matchesType && matchesQuery;
    card.classList.toggle("is-filtered", !show);
    if (show) visible += 1;
  });
  const empty = document.getElementById("pub-empty");
  if (empty) empty.hidden = visible !== 0;
}

function setupNavSpy() {
  const links = [...nav.querySelectorAll("a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const updateActive = () => {
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
    if (nearBottom) {
      setActive("contact");
      return;
    }
    const marker = window.scrollY + 120;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.offsetTop <= marker) current = section;
    });
    if (current) setActive(current.id);
  };

  updateActive();
  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", updateActive);
}

applyTheme(currentTheme());
renderPublications();
setupNavSpy();

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

togglePubs.addEventListener("click", () => {
  const expanded = togglePubs.getAttribute("aria-expanded") === "true";
  togglePubs.setAttribute("aria-expanded", String(!expanded));
  fullPubs.hidden = expanded;
  togglePubs.textContent = expanded
    ? "Show all 13+ publications & open datasets"
    : "Hide full publication list";
  if (!expanded) fullPubs.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

document.getElementById("copy-email").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const email = button.dataset.email;
  const label = button.querySelector("span");
  await copyText(email, "Copied");
  label.textContent = "Copied";
  window.setTimeout(() => {
    label.textContent = "Copy";
  }, 1400);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("click", (event) => {
  if (!nav.classList.contains("is-open")) return;
  if (nav.contains(event.target) || menuToggle.contains(event.target)) return;
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
});
