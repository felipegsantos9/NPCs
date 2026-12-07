
const cards = document.getElementById("cards");
const search = document.getElementById("search");
const trailFilter = document.getElementById("trailFilter");
const count = document.getElementById("count");
const noResults = document.getElementById("noResults");
const modal = document.getElementById("modal");
const closeModalButton = document.getElementById("closeModal");

const totalRecords = NPCS.length;
const lastRecord = Math.max(...NPCS.map(npc => npc.id), 0);

count.textContent = `${totalRecords} ${totalRecords === 1 ? "REGISTRO" : "REGISTROS"}`;
document.getElementById("lastRecord").textContent = String(lastRecord).padStart(3, "0");

let previousFocus = null;

const trails = [...new Set(NPCS.map(npc => npc.trail))]
  .sort((a, b) => a.localeCompare(b, "pt-BR"));

trails.forEach(trail => {
  const option = document.createElement("option");
  option.value = trail;
  option.textContent = trail;
  trailFilter.appendChild(option);
});

function normalizeText(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[“”"']/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

function getAliases(npc) {
  const aliases = [npc.name];

  if (npc.nickname) {
    aliases.push(npc.nickname);
  }

  const extraAliases = {
    "Zoey Hernandez": ["Zoey Resenha Hernandez", "Zoey Resenha"],
    "Alisha “Isha” James": ["Isha James", "Alisha James", "Isha"],
    "Lila Nevaeh": ["Lila"]
  };

  if (extraAliases[npc.name]) {
    aliases.push(...extraAliases[npc.name]);
  }

  return [...new Set(aliases.map(normalizeText))];
}

function parseRelation(relation) {
  const text = String(relation || "").trim();
  const match = text.match(/^([^:]+):\s*(.*?)\s+[—–-]\s+([\s\S]*)$/);

  if (!match) {
    return {
      label: "Relação",
      target: "",
      description: text
    };
  }

  const label = match[1].trim();
  const target = match[2].trim();
  let description = match[3].trim();

  const normalizedTarget = normalizeText(target);
  const normalizedDescription = normalizeText(description);

  if (
    normalizedTarget &&
    normalizedDescription.startsWith(normalizedTarget)
  ) {
    description = description
      .slice(target.length)
      .replace(/^[\s:—–,-]+/, "");
  }

  return {
    label,
    target,
    description
  };
}

function getRelationTargets(relation) {
  const parsed = parseRelation(relation);

  if (!parsed.target) return [];

  const target = normalizeText(parsed.target);

  if (
    target.includes("garotas da turma") ||
    target.includes("garota de outra turma") ||
    target.includes("nao possui interesse fixo")
  ) {
    return [];
  }

  return target
    .split(/\s*,\s*|\s+e\s+/)
    .map(name => name.trim())
    .filter(Boolean);
}

function relationMentions(relation, npc) {
  const targets = getRelationTargets(relation);
  const aliases = getAliases(npc);

  return targets.some(target => {
    return aliases.some(alias => {
      return target === alias ||
        target.includes(` ${alias} `) ||
        target.startsWith(`${alias} `) ||
        target.endsWith(` ${alias}`);
    });
  });
}

function getRelationCategory(relation) {
  const label = normalizeText(parseRelation(relation).label);

  if (label.includes("interesse")) return "interesse";
  if (label.includes("ja ficou")) return "ficou";
  if (label.includes("namoro")) return "namoro";

  if (
    label.includes("amizade") ||
    label.includes("confidente") ||
    label.includes("boa relacao")
  ) {
    return "amizade";
  }

  if (
    label.includes("rivalidade") ||
    label.includes("antipatia") ||
    label.includes("conturbada") ||
    label.includes("complicada") ||
    label.includes("provocacoes")
  ) {
    return "conflito";
  }

  if (label.includes("familiar")) return "familia";
  if (label.includes("profissional")) return "profissional";

  return label;
}

function getAllRelations(npc) {
  const ownRelations = npc.relations || [];
  const incomingRelations = [];

  NPCS.forEach(source => {
    if (source.id === npc.id) return;

    (source.relations || []).forEach(relation => {
      if (!relationMentions(relation, npc)) return;

      const parsed = parseRelation(relation);
      const category = getRelationCategory(relation);

      const alreadyExists = ownRelations.some(ownRelation => {
        return (
          relationMentions(ownRelation, source) &&
          getRelationCategory(ownRelation) === category
        );
      });

      if (alreadyExists) return;

      incomingRelations.push({
        label: category === "interesse" ? "Interesse recebido" : parsed.label,
        target: source.name,
        description: parsed.description
      });
    });
  });

  const formattedOwnRelations = ownRelations.map(relation => {
    const parsed = parseRelation(relation);

    return {
      label: parsed.label,
      target: parsed.target,
      description: parsed.description
    };
  });

  return [...formattedOwnRelations, ...incomingRelations];
}

function renderCards() {
  const term = normalizeText(search.value);
  const selectedTrail = trailFilter.value;

  const filtered = NPCS.filter(npc => {
    const relations = getAllRelations(npc);

    const searchable = normalizeText([
      npc.name,
      npc.nickname || "",
      npc.trail,
      npc.personality,
      npc.height || "",
      ...getAliases(npc),
      ...relations.map(relation =>
        `${relation.label} ${relation.target} ${relation.description}`
      )
    ].join(" "));

    return (
      (!term || searchable.includes(term)) &&
      (!selectedTrail || npc.trail === selectedTrail)
    );
  });

  cards.innerHTML = "";
  noResults.hidden = filtered.length > 0;

  filtered.forEach(npc => {
    const card = document.createElement("article");
    card.className = "npc-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Abrir ficha de ${npc.name}`);

    const portrait = document.createElement("div");
    portrait.className = "portrait";

    const image = document.createElement("img");
    image.src = npc.image;
    image.alt = `Retrato de ${npc.name}`;
    image.loading = "lazy";

    const number = document.createElement("span");
    number.className = "card-number";
    number.textContent = `Nº ${String(npc.id).padStart(3, "0")}`;

    portrait.append(image, number);

    const info = document.createElement("div");
    info.className = "card-info";

    const name = document.createElement("h3");
    name.className = "card-name";
    name.textContent = npc.name;

    const meta = document.createElement("div");
    meta.className = "card-meta";

    const trail = document.createElement("span");
    trail.className = "trail-tag";
    trail.textContent = npc.trail;

    const age = document.createElement("span");
    age.className = "card-age";
    age.textContent = `${npc.age} ANOS`;

    meta.append(trail, age);

    const open = document.createElement("span");
    open.className = "card-open";
    open.textContent = "CONSULTAR ARQUIVO ↗";

    info.append(name, meta, open);
    card.append(portrait, info);

    card.addEventListener("click", () => openProfile(npc));

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProfile(npc);
      }
    });

    cards.appendChild(card);
  });

  count.textContent = `${filtered.length} ${filtered.length === 1 ? "REGISTRO" : "REGISTROS"}`;
}

function openProfile(npc) {
  previousFocus = document.activeElement;

  const profileImage = document.getElementById("profileImage");
  const profileHeight = document.getElementById("profileHeight");

  profileImage.src = npc.image;
  profileImage.alt = `Retrato de ${npc.name}`;

  document.getElementById("profileNumber").textContent =
    `REGISTRO Nº ${String(npc.id).padStart(3, "0")}`;

  document.getElementById("profileName").textContent = npc.name;
  document.getElementById("profileAge").textContent = `${npc.age} ANOS`;
  document.getElementById("profileTrail").textContent = npc.trail;
  document.getElementById("profilePersonality").textContent = npc.personality;

  profileHeight.hidden = !npc.height;
  profileHeight.textContent = npc.height || "";

  document.getElementById("profileId").textContent =
    `ARQUIVO ${String(npc.id).padStart(3, "0")}`;

  const relations = document.getElementById("profileRelations");
  relations.innerHTML = "";

  const allRelations = getAllRelations(npc);

  if (allRelations.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-relations";
    empty.textContent = "Nenhuma relação registrada neste arquivo.";
    relations.appendChild(empty);
  } else {
    allRelations.forEach(item => {
      const row = document.createElement("div");
      row.className = "relation";

      const title = document.createElement("strong");
      title.textContent = item.target
        ? `${item.label} · ${item.target}`
        : item.label;

      const text = document.createElement("span");
      text.textContent = item.description;

      row.append(title, text);
      relations.appendChild(row);
    });
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeModalButton.focus();
}

function closeProfile() {
  if (!modal.classList.contains("open")) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (previousFocus && typeof previousFocus.focus === "function") {
    previousFocus.focus();
  }
}

search.addEventListener("input", renderCards);
trailFilter.addEventListener("change", renderCards);

closeModalButton.addEventListener("click", closeProfile);

modal.addEventListener("click", event => {
  if (event.target.hasAttribute("data-close")) {
    closeProfile();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeProfile();
  }
});

renderCards();
