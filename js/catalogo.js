/* catalogo.js — página Pets: busca por texto + filtro por espécie.
   Os filtros ficam na URL (?busca=...&especie=...), então dá para voltar,
   compartilhar o link e chegar filtrado vindo da página inicial. */

/* tira acentos e maiúsculas para "gatá" achar "Gata" */
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-busca");
  const campo = document.getElementById("busca-pet");
  const chips = document.querySelectorAll("[data-especie]");
  const lista = document.getElementById("lista-pets");
  const contagem = document.getElementById("contagem");

  const parametros = new URLSearchParams(location.search);
  const estado = {
    busca: parametros.get("busca") || "",
    especie: parametros.get("especie") || "Todos"
  };

  function filtrar() {
    const termo = normalizar(estado.busca);
    return PETS.filter((pet) => {
      const especieOk = estado.especie === "Todos" || pet.especie === estado.especie;
      const texto = normalizar(`${pet.nome} ${pet.especie} ${pet.cidade} ${pet.cor} ${pet.sexo}`);
      return especieOk && texto.includes(termo);
    });
  }

  function render() {
    const encontrados = filtrar();

    campo.value = estado.busca;
    chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.especie === estado.especie)));

    contagem.textContent =
      encontrados.length === 1 ? "1 pet encontrado" : `${encontrados.length} pets encontrados`;

    lista.innerHTML = encontrados.length
      ? encontrados.map((pet) => cardPetHTML(pet)).join("")
      : `<div class="empty-state">
           <h3>Nenhum pet encontrado</h3>
           <p>Não achamos pets para “${estado.busca || estado.especie}”. Tente outro nome ou cidade.</p>
           <button class="btn btn--outline" type="button" id="limpar-filtros">Limpar filtros</button>
         </div>`;

    // mantém a URL igual ao que está na tela
    const url = new URLSearchParams();
    if (estado.busca) url.set("busca", estado.busca);
    if (estado.especie !== "Todos") url.set("especie", estado.especie);
    history.replaceState(null, "", url.toString() ? `?${url}` : location.pathname);
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    estado.busca = campo.value;
    render();
  });

  // filtra enquanto digita
  campo.addEventListener("input", () => {
    estado.busca = campo.value;
    render();
  });

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      estado.especie = chip.dataset.especie;
      render();
    })
  );

  lista.addEventListener("click", (evento) => {
    if (evento.target.id !== "limpar-filtros") return;
    estado.busca = "";
    estado.especie = "Todos";
    render();
    campo.focus();
  });

  render();
});
