const API = "https://rickandmortyapi.com/api/character";
const cards = document.querySelector("#characters");
const message = document.querySelector("#message");
let currentPage = 1;
let lastPage = 1;

async function getCharacters(page = 1, name = "", status = "") {
  message.textContent = "Carregando...";
  cards.innerHTML = "";
  const params = new URLSearchParams({ page });
  if (name) params.set("name", name);
  if (status) params.set("status", status);
  try {
    const response = await fetch(`${API}?${params}`);
    if (!response.ok) throw new Error("Nenhum personagem encontrado com esses filtros.");
    const data = await response.json();
    currentPage = page;
    lastPage = data.info.pages;
    renderCharacters(data.results);
    message.textContent = `${data.info.count} personagens encontrados no total.`;
    updatePagination();
  } catch (error) {
    message.textContent = error.message;
    updatePagination(true);
  }
}

function renderCharacters(list) {
  cards.innerHTML = list.map(character => `
    <article class="card">
      <img src="${character.image}" alt="Imagem de ${character.name}" loading="lazy">
      <div class="info">
        <h2>${character.name}</h2>
        <span class="status">${character.status}</span>
        <div class="meta">
          Espécie: ${character.species}<br>
          Origem: ${character.origin.name}<br>
          Localização: ${character.location.name}
        </div>
      </div>
    </article>`).join("");
}

function updatePagination(disabled = false) {
  document.querySelector("#pageLabel").textContent = `Página ${currentPage} de ${lastPage}`;
  document.querySelector("#previous").disabled = disabled || currentPage <= 1;
  document.querySelector("#next").disabled = disabled || currentPage >= lastPage;
}

function applyFilters() {
  const name = document.querySelector("#nameFilter").value.trim();
  const status = document.querySelector("#statusFilter").value;
  getCharacters(1, name, status);
}

document.querySelector("#filterButton").addEventListener("click", applyFilters);
document.querySelector("#nameFilter").addEventListener("keydown", e => { if (e.key === "Enter") applyFilters(); });
document.querySelector("#clearButton").addEventListener("click", () => {
  document.querySelector("#nameFilter").value = "";
  document.querySelector("#statusFilter").value = "";
  getCharacters(1);
});
document.querySelector("#previous").addEventListener("click", () => getCharacters(currentPage - 1, document.querySelector("#nameFilter").value.trim(), document.querySelector("#statusFilter").value));
document.querySelector("#next").addEventListener("click", () => getCharacters(currentPage + 1, document.querySelector("#nameFilter").value.trim(), document.querySelector("#statusFilter").value));
getCharacters();
