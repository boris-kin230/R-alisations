const STORAGE_KEY = "boris_realisations_bibliques_v1";

const DEFAULT_DATA = [
  {
    id: "r1",
    date: "2026-11-29",
    author: "Boris",
    title: "Distinguer les ères de la Bible",
    theme: "Ères bibliques",
    keywords: ["ères", "7 ères", "création", "exode", "juges", "rois", "prophètes", "évangile", "recréation", "déluge"],
    realisation:
      "Durant cet enseignement, j'ai compris que l'histoire biblique se découpe en sept ères distinctes : l'ère de la création, de l'Exode et de la loi, des Juges, des rois, des prophètes, de l'Évangile du royaume des cieux, et enfin l'ère de la recréation et de la révélation. Dans Luc 12:54-56, Jésus reproche à la foule de savoir interpréter le ciel sans discerner le temps présent. Nous devons connaître notre propre temps et garder la parole de notre ère (la 7e). Zacharie 12:1 et Jérémie 32:27 rappellent que Dieu est le Créateur souverain. Les récits de Genèse 1 à 3 comportent une dimension parabolique, et Apocalypse 1:1-3 présente la révélation de Jésus-Christ donnée à Jean.",
    change:
      "Arrêter de vouloir tout maîtriser par mes propres forces et me remettre davantage à Dieu, en gardant fidèlement la parole liée à notre ère.",
    verses: "Luc 12:54-56, Zacharie 12:1, Jérémie 32:27, Apocalypse 1:1-3",
    heart:
      "J'ai ressenti le cœur d'un Dieu souverain et patient, qui organise l'histoire avec précision et cherche à nous réveiller pour ne pas rater le temps de la révélation.",
    questions: [
      "Le déluge a-t-il eu lieu sur toute la terre entière ?",
      "Comment Adam s'est laissé séduit par la convoitise alors que Dieu a soufflé l'esprit en lui ?"
    ]
  },
  {
    id: "r2",
    date: "2026-11-30",
    author: "Boris",
    title: "Les deux types de dieux — Connaître le seul vrai Dieu",
    theme: "Les deux dieux",
    keywords: ["vrai dieu", "esprit", "créateur", "jéhovah", "je suis", "anges", "monde spirituel"],
    realisation:
      "On ne peut pas se dire enfant de Dieu et vouloir habiter au Royaume des cieux sans vraiment Le connaître (Jean 17:3 ; Genèse 1:26-27). Connaître le seul vrai Dieu est indispensable pour faire sa volonté et distinguer le bon esprit. Il existe des réalités infiniment grandes et infiniment petites qui échappent à nos sens physiques (comme l'air ou l'électricité). À travers la Parole, on discerne Dieu : Créateur de toute chose visible et invisible, Esprit créateur (Jean 4:24), auto-existant (« Je suis », Exode 3:14, Jéhovah), entouré d'anges (Apocalypse 5:11 ; Hébreux 1:14).",
    change:
      "M'interroger sincèrement sur mon attitude envers Dieu, croire pleinement en la réalité spirituelle et m'appuyer sur la Parole pour connaître le seul vrai Dieu.",
    verses: "Jean 17:3, Genèse 1:26-27, Jean 4:24, Exode 3:14, Colossiens 1:16, Hébreux 1:14",
    heart:
      "Un Dieu vivant, souverain et créateur, qui nous révèle sa Parole pour entrer en relation avec Lui.",
    questions: []
  },
  {
    id: "r3",
    date: "2026-12-01",
    author: "Boris",
    title: "Les deux types de dieux (2) — Luciel, Satan et le discernement spirituel",
    theme: "Les deux dieux",
    keywords: ["luciel", "satan", "serpent", "dragon", "orgueil", "avidité", "discernement", "pharisiens"],
    realisation:
      "Luciel était un ange comblé de sagesse, de beauté et d'amour, mais il a laissé l'orgueil et l'avidité grandir en lui jusqu'à vouloir être son propre dieu (Ésaïe 14:12-15 ; Ézéchiel 28:11-19). Dieu a créé Luciel, pas Satan : sa chute vient de sa propre arrogance. D'autres anges l'ont suivi (2 Pierre 2:4 ; Jude 1:6) et ils ont été précipités vers la terre (Apocalypse 12:7-9). Dans Genèse 3:1, le serpent qui parle est une image parabolique de Satan (Apocalypse 20:2 ; Matthieu 23:33). Comme Satan est un esprit, on ne peut le contrer qu'en connaissant la Parole pour avoir le discernement.",
    change:
      "Garder une vigilance spirituelle constante, cultiver l'humilité et approfondir la Parole pour résister à tout esprit de division.",
    verses: "Ésaïe 14:12-15, Ézéchiel 28:11-19, Apocalypse 12:7-9, Genèse 3:1, Apocalypse 20:2, Matthieu 23:33",
    heart:
      "Un Dieu saint, pur et bon, attristé par la trahison de sa créature, mais qui nous donne sa Parole comme lumière.",
    questions: [
      "Pourquoi c'est à nous de subir les conséquences de la rébellion de Satan, pourquoi précisément la terre ?",
      "Dieu est saint et rempli uniquement de bien mais pourquoi son ange Luciel a eu la pensée de la violence et de l'iniquité ?",
      "Dieu a-t-il volontairement laissé le Serpent tenter et mentir à Adam et Ève ?",
      "Les Israélites au Moyen Âge sans les moyens d'avoir une Torah vont-ils rater le paradis pour ça ?",
      "Si Dieu savait déjà que Luciel allait se rebeller, pourquoi l'avoir créé avec autant de beauté et de sagesse ?",
      "Comment reconnaître concrètement si une pensée vient de notre cœur, de Dieu ou de Satan ?"
    ]
  },
  {
    id: "r4",
    date: "2026-12-03",
    author: "Boris",
    title: "Les deux types de dieux (3) — Distinguer les faux pasteurs et examiner nos convoitises",
    theme: "Discernement",
    keywords: ["faux pasteurs", "faux prophètes", "judas", "argent", "convoitise", "possession", "ange de lumière"],
    realisation:
      "Il faut éprouver les esprits et les faux prophètes à travers la Parole (1 Jean 4:1 ; 2 Corinthiens 11:13-15). Un esprit passe par une chair pour transmettre sa parole : le vrai pasteur unit Parole de vérité et Esprit de Dieu (Jean 3:31-34), tandis que l'adversaire se déguise en ange de lumière. L'exemple de Judas Iscariote montre comment la convoitise (l'amour de l'argent) ouvre une brèche au diable : nous devons donc nous examiner honnêtement sur nos propres avidités (argent, sexe, débauche, mensonges, orgueil).",
    change:
      "Passer au crible mes propres convoitises devant Dieu, ne jamais baisser la garde et vérifier tout enseignement à la lumière de la Parole.",
    verses: "1 Jean 4:1, Jean 3:31-34, 2 Corinthiens 11:13-15, Jean 8:44, 2 Thessaloniciens 2:4",
    heart:
      "Un Dieu protecteur et clairvoyant qui nous appelle à l'honnêteté du cœur pour garder notre âme pure.",
    questions: [
      "Je trouve que le traitement infligé aux scribes et pharisiens est un peu injuste ?",
      "Pourquoi Dieu a accordé la repentance à Satan alors que Sodome et Gomorrhe et Canaan n'ont pas eu la même chance ?",
      "Sans l'action de Judas, comment Jésus allait accomplir la prophétie ?"
    ]
  },
  {
    id: "r5",
    date: "2026-12-08",
    author: "Boris",
    title: "Les secrets du royaume des cieux en paraboles",
    theme: "Paraboles",
    keywords: ["parabole", "semence", "vigne", "renards", "coquille", "création", "romains 1:20"],
    realisation:
      "Les secrets du royaume des cieux et des prophéties sont cachés dans des paraboles, comme une coquille d'œuf qui protège l'intérieur. Une parabole compare deux entités ayant les mêmes caractéristiques : pour comprendre les paraboles, il faut observer la création physique (Romains 1:20). Exemples : la semence = la Parole (Luc 8:11), la vigne = Israël (Ésaïe 5:7), les renards = faux prophètes (Ézéchiel 13:4). Ésaïe 55:8-9 et Jean 16:12 rappellent d'avancer avec humilité et mesure.",
    change:
      "Arrêter de décrypter les secrets de Dieu par mes propres idées et assimiler la Parole progressivement.",
    verses: "Luc 8:11, Ésaïe 5:7, Ézéchiel 13:4, Romains 1:20, Jean 16:12",
    heart:
      "Un Dieu sage et pédagogue qui place des repères concrets dans sa création et révèle ses secrets au bon moment.",
    questions: []
  },
  {
    id: "r6",
    date: "2026-12-10",
    author: "Boris",
    title: "Les secrets du royaume des cieux en parabole (Intro 3)",
    theme: "Paraboles",
    keywords: ["parabole", "mystères", "prophétie", "psaumes 78:2", "standard", "bible"],
    realisation:
      "La Bible doit rester notre standard de référence pour déchiffrer les paraboles, sans se fier à nos propres pensées. Dieu a parlé en paraboles notamment pour cacher les mystères du royaume des cieux à Satan. Jésus lui-même parlait en paraboles pour accomplir la prophétie (Psaumes 78:2 / Matthieu 13:34), révélant ces mystères à ceux qui ont le cœur ouvert (Matthieu 13:10-14 ; Marc 4:11 ; Luc 8:10 ; Ésaïe 6:9-11).",
    change:
      "M'appuyer uniquement sur la Parole plutôt que sur mes raisonnements pour comprendre les paraboles.",
    verses: "Matthieu 13:10-14, Matthieu 13:34, Romains 1:20, Ésaïe 5:7, Ézéchiel 13:4",
    heart:
      "Un Dieu sage et stratégique qui protège ses mystères tout en cherchant des cœurs attentifs et humbles.",
    questions: [
      "Les Israélites au temps du premier avènement seront-ils jugés comme nous alors qu'ils n'ont pas eu la même dose de Parole que nous ?"
    ]
  },
  {
    id: "r7",
    date: "2026-12-14",
    author: "Boris",
    title: "L'histoire d'Adam",
    theme: "Genèse & Création",
    keywords: ["adam", "genèse", "poussière", "souffle", "peuple élu", "job 33:6", "esprit"],
    realisation:
      "Des hommes existaient déjà sur terre avant Adam (civilisation chinoise, Genèse 4:14-17 où Caïn craint d'être tué par ceux qu'il rencontrera). La Bible est l'histoire de Dieu et de son peuple élu : Adam est le premier homme élu de Dieu, pas le premier humain physique. Genèse 2:7 et Job 33:6 montrent une dimension spirituelle et d'alliance : sans le souffle et la Parole de Dieu, l'homme n'est que poussière (Jean 6:63).",
    change:
      "Garder la Parole de Dieu vivante en moi afin d'être spirituellement vivant devant Lui.",
    verses: "Genèse 2:7, Genèse 4:14-17, Job 33:6, Jean 6:63",
    heart:
      "Un Dieu qui cherche à nous donner une vraie vie spirituelle par son souffle et sa parole.",
    questions: [
      "Pourquoi Dieu a inspiré Moïse pour qu'il rédige le début de la Genèse de cette manière ?"
    ]
  },
  {
    id: "r8",
    date: "2026-12-20",
    author: "Boris",
    title: "Parlons de Noël",
    theme: "Culture & Sainteté",
    keywords: ["noël", "25 décembre", "solstice", "païen", "saint nicolas", "sapin", "sainteté", "jérémie 10"],
    realisation:
      "La Bible ne dit jamais que Jésus est né un 25 décembre : cette date provient d'anciennes fêtes romaines du solstice d'hiver, avec des symboles culturels comme saint Nicolas (Père Noël) et le sapin toujours vert. Il faut distinguer faits culturels et religion pour ne pas mélanger les coutumes des hommes à l'adoration d'un Dieu saint. Jérémie 10:2-4 met en garde contre les coutumes des nations, et Romains 12:2 appelle à ne pas se conformer au siècle présent.",
    change:
      "Garder un cœur joyeux avec mes proches tout en restant lucide et fidèle à la sainteté de Dieu.",
    verses: "Jérémie 10:2-4, Romains 12:2, Romains 1:22-25",
    heart:
      "Un Dieu jaloux de sa sainteté qui nous demande clarté et droiture pour un culte pur.",
    questions: [
      "Comment devrons-nous nous comporter concrètement les 25 et 31 décembre avec nous-mêmes et notre entourage pour ne pas désobéir à Dieu dans l'ignorance ?"
    ]
  },
  {
    id: "r9",
    date: "2026-12-21",
    author: "Boris",
    title: "Le secret de l'agriculture céleste",
    theme: "Agriculture céleste",
    keywords: ["semence", "vérité", "mensonge", "nicodème", "jean 17:17", "introspection", "côte d'adam"],
    realisation:
      "J'ai réalisé que pour comprendre les paraboles de Dieu (la clé pour connaître les secrets du royaume des cieux), il faut bien observer la création de Dieu. La semence (dimension physique) et la parole de Dieu (dimension spirituelle) partagent les mêmes caractéristiques : origine de la vie, croissance et enracinement, patrimoine génétique, multiplication et fruit selon ce qu'on a semé. Dans le monde spirituel, il n'y a que deux types de semences : la vérité (Jean 17:17) et le mensonge (Jean 8:44). Comme avec Nicodème, je dois m'introspecter.",
    change:
      "M'examiner pour vérifier quelle semence grandit en moi, garder la parole comme base de discernement, et mettre les actions pour changer.",
    verses: "Jean 17:17, Jean 8:44, Romains 1:20",
    heart:
      "Miséricordieux, qui nous donne une chance de nous racheter même si on était sous la mauvaise semence.",
    questions: [
      "Pourquoi la Genèse a parlé de la côte d'Adam dans la formation d'Ève, est-ce la côte d'Adam qui a soufflé l'esprit de Dieu dans les narines d'Ève ?",
      "Le serpent étant spirituel (Apocalypse 20:2), pourquoi Dieu a-t-il maudit le serpent physique (marcher sur le ventre, manger la poussière, mordre les pieds de la femme) ?"
    ]
  },
  {
    id: "r10",
    date: "2026-12-22",
    author: "Boris",
    title: "Le secret de l'agriculture céleste (suite) — Le champ, le blé, l'ivraie et la moisson",
    theme: "Agriculture céleste",
    keywords: ["champ", "blé", "ivraie", "moisson", "bonne terre", "chrétienté", "apocalypse 14:4"],
    realisation:
      "J'ai réalisé qu'il y a deux types de semences : la vérité (bonne semence, incorruptible) et le mensonge (fausse vérité). 1 Corinthiens 3:9 rappelle que nous sommes le champ de Dieu. Notre cœur se divise en quatre champs dès que la semence est posée : les trois premiers (le long du chemin, pierreux, épineux) sont liés à l'action du diable, et notre objectif est d'être uniquement dans la bonne terre. À grande échelle, le champ désigne le monde (la chrétienté) où coexistent le blé et l'ivraie jusqu'à la moisson. Cela explique aussi la multitude d'enseignements qui proclament tous parler pour Dieu.",
    change:
      "Observer une longue période d'introspection.",
    verses: "Apocalypse 14:4, 1 Corinthiens 3:9, Matthieu 13:38-39",
    heart:
      "Patient et juste, qui laisse le temps de grandir avant le tri de la moisson.",
    questions: [
      "Je n'ai pas bien compris en quoi le « monde » dont parlait Jésus fait allusion à la chrétienté."
    ]
  }
];

let realisations = loadData();
let filteredCache = [];

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...DEFAULT_DATA];
  } catch {
    return [...DEFAULT_DATA];
  }
}

function persistData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(realisations));
}

function formatDateFR(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function populateThemes() {
  const select = document.getElementById("themeFilter");
  const current = select.value;
  const themes = [...new Set(realisations.map(r => r.theme).filter(Boolean))].sort();
  select.innerHTML = `<option value="all">Tous les thèmes (${themes.length})</option>` +
    themes.map(t => `<option value="${t}">${t}</option>`).join("");
  if (themes.includes(current)) select.value = current;
}

function applyFilters() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const theme = document.getElementById("themeFilter").value;
  const sort = document.getElementById("sortFilter").value;
  const dateFrom = document.getElementById("dateFrom").value;
  const dateTo = document.getElementById("dateTo").value;

  document.getElementById("clearSearchBtn").style.visibility = q ? "visible" : "hidden";

  let list = realisations.filter(item => {
    const haystack = [
      item.title,
      item.theme,
      item.realisation,
      item.change,
      item.verses,
      item.heart,
      (item.keywords || []).join(" "),
      (item.questions || []).join(" ")
    ].join(" ").toLowerCase();

    if (q && !haystack.includes(q)) return false;
    if (theme !== "all" && item.theme !== theme) return false;
    if (dateFrom && item.date < dateFrom) return false;
    if (dateTo && item.date > dateTo) return false;
    return true;
  });

  if (sort === "oldest") list.sort((a, b) => a.date.localeCompare(b.date));
  if (sort === "newest") list.sort((a, b) => b.date.localeCompare(a.date));
  if (sort === "title-asc") list.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "title-desc") list.sort((a, b) => b.title.localeCompare(a.title));

  filteredCache = list;
  renderCards(list);
}

function renderCards(list) {
  const grid = document.getElementById("cardsGrid");
  const empty = document.getElementById("emptyState");
  document.getElementById("statTotal").textContent = realisations.length;
  document.getElementById("statVisible").textContent = list.length;

  if (!list.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  grid.innerHTML = list.map((item, idx) => `
    <article class="card" style="animation-delay: ${Math.min(idx * 0.05, 0.35)}s">
      <div class="card-top">
        <span class="badge-date"><i class="fa-regular fa-calendar"></i> ${formatDateFR(item.date)}</span>
        <span class="badge-theme">${item.theme || "Étude"}</span>
      </div>
      <h3>${item.title}</h3>
      <p class="card-excerpt">${item.realisation}</p>
      ${item.verses ? `<div class="card-verses"><i class="fa-solid fa-book-open"></i> ${item.verses}</div>` : ""}
      <div class="card-tags">
        ${(item.keywords || []).slice(0, 5).map(k => `<span class="tag">#${k}</span>`).join("")}
      </div>
      <div class="card-footer">
        <button class="btn btn-sm btn-primary" onclick="openViewModal('${item.id}')">
          <i class="fa-solid fa-eye"></i> Lire la fiche
        </button>
        <div>
          <button class="btn btn-sm btn-ghost" onclick="openFormModal('${item.id}')" title="Modifier">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="btn btn-sm btn-danger-soft" onclick="deleteRealisation('${item.id}')" title="Supprimer">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function openViewModal(id) {
  const item = realisations.find(r => r.id === id);
  if (!item) return;

  const qs = (item.questions || []).length
    ? `<ul>${item.questions.map(q => `<li>${q}</li>`).join("")}</ul>`
    : `<p>Aucune question notée.</p>`;

  document.getElementById("viewModalContent").innerHTML = `
    <div class="card-top" style="margin-bottom:.75rem;">
      <span class="badge-date"><i class="fa-regular fa-calendar"></i> ${formatDateFR(item.date)}</span>
      <span class="badge-theme">${item.theme || "Étude"}</span>
    </div>
    <h2 style="font-family:'Cinzel',serif;color:#f6dc92;margin-bottom:.4rem;">${item.title}</h2>
    <p style="color:#94a3b8;font-size:.88rem;">Auteur : ${item.author || "Boris"}</p>

    <div class="modal-section">
      <h4>❤️ Ma réalisation / Ce qui m'a marqué, touché</h4>
      <p>${item.realisation}</p>
    </div>

    ${item.change ? `
    <div class="modal-section">
      <h4>✨ Ce que je souhaite changer après cette leçon</h4>
      <p>${item.change}</p>
    </div>` : ""}

    ${item.verses ? `
    <div class="modal-section">
      <h4>📖 Verset(s) marquant(s)</h4>
      <p>${item.verses}</p>
    </div>` : ""}

    ${item.heart ? `
    <div class="modal-section">
      <h4>💖 Comment ai-je ressenti le cœur de Dieu ?</h4>
      <p>${item.heart}</p>
    </div>` : ""}

    <div class="modal-section">
      <h4>🧐 Mes questions / Ce que je n'ai pas compris</h4>
      ${qs}
    </div>
  `;
  document.getElementById("viewModal").classList.remove("hidden");
}

function openFormModal(id = null) {
  const form = document.getElementById("realisationForm");
  form.reset();
  document.getElementById("editId").value = id || "";

  if (id) {
    const item = realisations.find(r => r.id === id);
    if (!item) return;
    document.getElementById("formTitle").innerHTML = `<i class="fa-solid fa-pen"></i> Modifier la réalisation`;
    document.getElementById("fDate").value = item.date;
    document.getElementById("fAuthor").value = item.author || "Boris";
    document.getElementById("fTitle").value = item.title;
    document.getElementById("fTheme").value = item.theme || "";
    document.getElementById("fKeywords").value = (item.keywords || []).join(", ");
    document.getElementById("fRealisation").value = item.realisation;
    document.getElementById("fChange").value = item.change || "";
    document.getElementById("fVerses").value = item.verses || "";
    document.getElementById("fHeart").value = item.heart || "";
    document.getElementById("fQuestions").value = (item.questions || []).join("\n");
  } else {
    document.getElementById("formTitle").innerHTML = `<i class="fa-solid fa-feather-pointed"></i> Nouvelle réalisation`;
    document.getElementById("fDate").value = new Date().toISOString().split("T")[0];
  }

  document.getElementById("formModal").classList.remove("hidden");
}

function saveRealisation(e) {
  e.preventDefault();
  const id = document.getElementById("editId").value;
  const payload = {
    id: id || "r_" + Date.now(),
    date: document.getElementById("fDate").value,
    author: document.getElementById("fAuthor").value.trim() || "Boris",
    title: document.getElementById("fTitle").value.trim(),
    theme: document.getElementById("fTheme").value.trim() || "Étude",
    keywords: document.getElementById("fKeywords").value.split(",").map(s => s.trim()).filter(Boolean),
    realisation: document.getElementById("fRealisation").value.trim(),
    change: document.getElementById("fChange").value.trim(),
    verses: document.getElementById("fVerses").value.trim(),
    heart: document.getElementById("fHeart").value.trim(),
    questions: document.getElementById("fQuestions").value.split("\n").map(s => s.trim()).filter(Boolean)
  };

  if (id) {
    realisations = realisations.map(r => r.id === id ? payload : r);
    showToast("Fiche mise à jour !");
  } else {
    realisations.push(payload);
    showToast("Nouvelle réalisation ajoutée !");
  }

  persistData();
  populateThemes();
  applyFilters();
  closeModal("formModal");
}

function deleteRealisation(id) {
  if (!confirm("Supprimer définitivement cette fiche ?")) return;
  realisations = realisations.filter(r => r.id !== id);
  persistData();
  populateThemes();
  applyFilters();
  showToast("Fiche supprimée.");
}

function quickFilter(which) {
  if (!realisations.length) return;
  const sorted = [...realisations].sort((a, b) => a.date.localeCompare(b.date));
  const target = which === "first" ? sorted[0] : sorted[sorted.length - 1];
  openViewModal(target.id);
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  applyFilters();
}

function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("themeFilter").value = "all";
  document.getElementById("sortFilter").value = "oldest";
  document.getElementById("dateFrom").value = "";
  document.getElementById("dateTo").value = "";
  applyFilters();
}

function resetAndHome() {
  resetFilters();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function closeOnBackdrop(e, id) {
  if (e.target.id === id) closeModal(id);
}

function exportData() {
  const blob = new Blob([JSON.stringify(realisations, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `realisations_boris_${new Date().toISOString().split("T")[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Sauvegarde téléchargée !");
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (Array.isArray(parsed)) {
        realisations = parsed;
        persistData();
        populateThemes();
        applyFilters();
        showToast("Fiches importées avec succès !");
      }
    } catch {
      alert("Fichier JSON invalide.");
    }
  };
  reader.readAsText(file);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2800);
}

window.addEventListener("scroll", () => {
  const btn = document.getElementById("scrollTopBtn");
  btn.classList.toggle("show", window.scrollY > 260);
});

populateThemes();
applyFilters();
