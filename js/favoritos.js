/* favoritos.js — lista os pets salvos (vem do localStorage) */
document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-favoritos");
  const resumo = document.getElementById("resumo-favoritos");

  function render() {
    const salvos = lerFavoritos().map(buscarPet);
    resumo.textContent =
      salvos.length === 0
        ? "Você ainda não salvou nenhum pet."
        : `${salvos.length} ${salvos.length === 1 ? "pet salvo" : "pets salvos"} neste navegador.`;

    lista.innerHTML = salvos.length
      ? salvos.map((pet) => cardPetHTML(pet, 2)).join("")
      : `<div class="empty-state">
           <h2>Nenhum favorito ainda</h2>
           <p>Toque no coração de um pet para guardar aqui e decidir com calma.</p>
           <a class="btn btn--primary" href="pets.html">Ver pets disponíveis</a>
         </div>`;
  }

  // quando desfavorita aqui, o card some na hora
  document.addEventListener("favoritos-mudaram", render);
  render();
});
