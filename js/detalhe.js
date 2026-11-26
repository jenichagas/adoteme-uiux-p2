/* detalhe.js — perfil do pet. Lê o id da URL (pet.html?id=amora). */
document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(location.search).get("id") || "amora";
  const pet = buscarPet(id);
  const area = document.getElementById("perfil");

  if (!pet) {
    document.title = "Pet não encontrado — Adoteme";
    area.innerHTML = `
      <div class="empty-state">
        <h1>Pet não encontrado</h1>
        <p>Esse perfil não existe ou o pet já foi adotado.</p>
        <a class="btn btn--primary" href="pets.html">Ver pets disponíveis</a>
      </div>`;
    return;
  }

  document.title = `${pet.nome} — Adoteme`;
  const r = pet.responsavel;
  const iniciais = r.nome.split(" ").map((p) => p[0]).slice(0, 2).join("");
  const artigo = pet.sexo === "Fêmea" ? "a" : "o";

  area.innerHTML = `
    <article class="pet-detail">
      <div class="pet-detail-media">
        <img src="${pet.foto}" alt="${pet.alt}" width="640" height="480" />
        ${botaoFavoritoHTML(pet)}
      </div>

      <div class="pet-detail-info">
        <h1>${pet.nome} <span class="pet-tag">${pet.especie}</span></h1>
        <p class="pet-meta">${ICONES.local} ${pet.cidade}, a ${pet.distancia} de você</p>

        <dl class="pet-attributes">
          <div class="pet-attribute"><dt>Sexo</dt><dd>${pet.sexo}</dd></div>
          <div class="pet-attribute"><dt>Idade</dt><dd>${pet.idade}</dd></div>
          <div class="pet-attribute"><dt>Raça</dt><dd>${pet.raca}</dd></div>
          <div class="pet-attribute"><dt>Peso</dt><dd>${pet.peso}</dd></div>
        </dl>

        <h2>Saúde</h2>
        <ul class="health-list">
          ${pet.saude
            .map(
              (s) => `<li class="health-badge ${s.ok ? "health-badge--ok" : "health-badge--pending"}">
                        ${s.ok ? ICONES.ok : ICONES.pendente} ${s.item}</li>`
            )
            .join("")}
        </ul>

        <h2>Sobre ${artigo} ${pet.nome}</h2>
        <p>${pet.descricao}</p>

        <div class="owner-card">
          ${r.foto ? `<img src="${r.foto}" alt="" width="48" height="48" />` : `<span class="avatar" aria-hidden="true">${iniciais}</span>`}
          <div class="owner-info">
            <span>Responsável · ${r.papel}</span>
            <strong>${r.nome}</strong>
          </div>
          <div class="owner-actions">
            <a class="btn btn--outline btn--sm" href="tel:${r.telefone}">Ligar</a>
            <a class="btn btn--outline btn--sm" href="contato.html?pet=${pet.id}&assunto=duvida#formulario">Mandar mensagem</a>
          </div>
        </div>

        <section class="next-steps" aria-labelledby="como-adotar">
          <h2 id="como-adotar">Como funciona a adoção</h2>
          <ol>
            <li>Você preenche um formulário curto sobre você e sua casa.</li>
            <li>${r.nome} recebe o pedido e responde em até 48 horas.</li>
            <li>Vocês combinam uma visita antes de ${artigo} ${pet.nome} ir para casa.</li>
          </ol>
          <a class="btn btn--primary btn--block" href="contato.html?pet=${pet.id}#formulario">Quero adotar ${artigo} ${pet.nome}</a>
        </section>
      </div>
    </article>`;

  // outros pets (sem o atual)
  document.getElementById("lista-outros").innerHTML = PETS.filter((p) => p.id !== pet.id)
    .slice(0, 3)
    .map((p) => cardPetHTML(p, 3))
    .join("");
});
