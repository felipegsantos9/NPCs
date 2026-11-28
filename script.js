const cards = document.getElementById("cards");
const search = document.getElementById("search");
const trailFilter = document.getElementById("trailFilter");
const count = document.getElementById("count");
const noResults = document.getElementById("noResults");
const modal = document.getElementById("modal");

const trails = [...new Set(NPCS.map(npc => npc.trail))].sort((a,b) => a.localeCompare(b, "pt-BR"));
trails.forEach(trail => {
  const option = document.createElement("option");
  option.value = trail;
  option.textContent = trail;
  trailFilter.appendChild(option);
});

function renderCards() {
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  const selectedTrail = trailFilter.value;
  const filtered = NPCS.filter(npc => {
    const searchable = [npc.name, npc.trail, npc.personality, ...npc.relations].join(" ").toLocaleLowerCase("pt-BR");
    return (!term || searchable.includes(term)) && (!selectedTrail || npc.trail === selectedTrail);
  });

  cards.innerHTML = "";
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "REGISTRO" : "REGISTROS"}`;
  noResults.hidden = filtered.length > 0;

  filtered.forEach(npc => {
    const card = document.createElement("article");
    card.className = "npc-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Abrir ficha de ${npc.name}`);
    card.innerHTML = `
      <div class="portrait">
        <img src="${npc.image}" alt="Retrato de ${npc.name}" loading="lazy">
        <span class="card-number">Nº ${String(npc.id).padStart(3,"0")}</span>
      </div>
      <div class="card-info">
        <h3 class="card-name"></h3>
        <div class="card-meta"><span class="trail-tag"></span><span class="card-age">${npc.age} ANOS</span></div>
        <span class="card-open">CONSULTAR ARQUIVO ↗</span>
      </div>`;
    card.querySelector(".card-name").textContent = npc.name;
    card.querySelector(".trail-tag").textContent = npc.trail;
    card.addEventListener("click", () => openProfile(npc));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProfile(npc);
      }
    });
    cards.appendChild(card);
  });
}

function openProfile(npc) {
  document.getElementById("profileImage").src = npc.image;
  document.getElementById("profileImage").alt = `Retrato de ${npc.name}`;
  document.getElementById("profileNumber").textContent = `REGISTRO Nº ${String(npc.id).padStart(3,"0")}`;
  document.getElementById("profileName").textContent = npc.name;
  document.getElementById("profileAge").textContent = `${npc.age} ANOS`;
  document.getElementById("profileTrail").textContent = npc.trail;
  document.getElementById("profilePersonality").textContent = npc.personality;
  document.getElementById("profileId").textContent = `ARQUIVO ${String(npc.id).padStart(3,"0")}`;

  const relations = document.getElementById("profileRelations");
  relations.innerHTML = "";
  npc.relations.forEach(item => {
    const separator = item.indexOf(" — ");
    const label = separator >= 0 ? item.slice(0, separator) : "Relação";
    const description = separator >= 0 ? item.slice(separator + 3) : item;
    const row = document.createElement("div");
    row.className = "relation";
    const title = document.createElement("strong");
    title.textContent = label;
    const text = document.createElement("span");
    text.textContent = description;
    row.append(title, text);
    relations.appendChild(row);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeModal").focus();
}

function closeProfile() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

search.addEventListener("input", renderCards);
trailFilter.addEventListener("change", renderCards);
document.getElementById("closeModal").addEventListener("click", closeProfile);
modal.addEventListener("click", event => {
  if (event.target.hasAttribute("data-close")) closeProfile();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProfile();
});

renderCards();
