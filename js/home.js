/* home.js — mostra os pets em destaque na página inicial */
document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-destaques");
  lista.innerHTML = PETS.slice(0, 4).map((pet) => cardPetHTML(pet)).join("");
});
