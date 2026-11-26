/* app.js — comportamentos usados em todas as páginas:
   menu do celular, favoritos (localStorage), card de pet e aviso (toast). */

/* ---------- Favoritos no localStorage ---------- */
const CHAVE_FAVORITOS = "adoteme:favoritos";

function lerFavoritos() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS));
    return Array.isArray(lista) ? lista.filter((id) => buscarPet(id)) : [];
  } catch (erro) {
    return []; // dado corrompido ou localStorage bloqueado: começa vazio
  }
}

function salvarFavoritos(lista) {
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
  } catch (erro) {
    /* navegação privada pode bloquear; o site continua funcionando */
  }
}

function ehFavorito(id) {
  return lerFavoritos().includes(id);
}

function alternarFavorito(id) {
  const lista = lerFavoritos();
  const salvo = lista.includes(id);
  const nova = salvo ? lista.filter((item) => item !== id) : [...lista, id];
  salvarFavoritos(nova);
  return !salvo;
}

/* ---------- Ícones (SVG) ---------- */
const ICONES = {
  coracao:
    '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  local:
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  idade:
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  ok: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  pendente:
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>'
};

/* ---------- Botão de favoritar ---------- */
function botaoFavoritoHTML(pet, classeExtra = "") {
  const salvo = ehFavorito(pet.id);
  return `<button class="favorite-btn ${classeExtra}" type="button" data-fav="${pet.id}"
    aria-pressed="${salvo}" aria-label="Salvar ${pet.nome} nos favoritos">${ICONES.coracao}</button>`;
}

/* ---------- Card de pet (componente reutilizado em 4 páginas) ---------- */
function cardPetHTML(pet, nivelTitulo = 3) {
  const h = `h${nivelTitulo}`;
  return `
    <article class="pet-card">
      <div class="pet-card-media">
        <img src="${pet.foto}" alt="${pet.alt}" loading="lazy" width="400" height="320" />
        ${botaoFavoritoHTML(pet)}
      </div>
      <div class="pet-card-body">
        <${h}>${pet.nome} <span class="pet-tag">${pet.especie}</span></${h}>
        <p class="pet-meta">${ICONES.idade} ${pet.sexo}, ${pet.idade}</p>
        <p class="pet-meta">${ICONES.local} ${pet.cidade} (${pet.distancia})</p>
        <a class="btn btn--outline btn--sm" href="pet.html?id=${pet.id}">
          Ver perfil<span class="sr-only"> de ${pet.nome}</span>
        </a>
      </div>
    </article>`;
}

/* ---------- Contador de favoritos no menu ---------- */
function atualizarContador() {
  const total = lerFavoritos().length;
  document.querySelectorAll("[data-contador-favoritos]").forEach((el) => {
    el.querySelector(".count-badge").textContent = total;
    el.hidden = total === 0; // sem favoritos, o número some (e o leitor de tela não lê "pets salvos")
  });
}

/* ---------- Aviso flutuante ---------- */
let temporizadorAviso;
function mostrarAviso(texto) {
  const aviso = document.getElementById("aviso");
  if (!aviso) return;
  aviso.textContent = texto;
  aviso.hidden = false;
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => (aviso.hidden = true), 2800);
}

/* ---------- Menu do celular ---------- */
function iniciarMenu() {
  const botao = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu-principal");
  if (!botao || !menu) return;

  function fechar() {
    menu.classList.remove("is-open");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir menu");
  }

  botao.addEventListener("click", () => {
    const abrir = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  });

  // Esc fecha o menu e devolve o foco para o botão
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("is-open")) {
      fechar();
      botao.focus();
    }
  });
}

/* ---------- Clique em qualquer coração do site (delegação de eventos) ---------- */
document.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-fav]");
  if (!botao) return;

  const id = botao.dataset.fav;
  const salvo = alternarFavorito(id);
  const pet = buscarPet(id);

  // atualiza todos os corações do mesmo pet na página
  document.querySelectorAll(`[data-fav="${id}"]`).forEach((b) => b.setAttribute("aria-pressed", String(salvo)));
  atualizarContador();
  const o = pet.sexo === "Fêmea" ? "a" : "o";
  mostrarAviso(salvo ? `${pet.nome} foi salv${o} nos favoritos` : `${pet.nome} saiu dos favoritos`);
  document.dispatchEvent(new CustomEvent("favoritos-mudaram"));
});

document.addEventListener("DOMContentLoaded", () => {
  iniciarMenu();
  atualizarContador();
});
