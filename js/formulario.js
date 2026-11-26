/* formulario.js — formulário de adoção/contato.
   Validação em português, campo a campo, com mensagem ligada ao campo
   (aria-describedby) e resumo de erros. Pedidos enviados ficam no localStorage. */

const CHAVE_PEDIDOS = "adoteme:pedidos";

function lerPedidos() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_PEDIDOS));
    return Array.isArray(lista) ? lista : [];
  } catch (erro) {
    return [];
  }
}

function salvarPedido(pedido) {
  try {
    localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify([pedido, ...lerPedidos()].slice(0, 10)));
  } catch (erro) {
    /* sem localStorage o envio continua funcionando, só não fica no histórico */
  }
}

/* máscara de telefone: (27) 99999-9999 */
function mascararTelefone(valor) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/* regras de cada campo: devolve a mensagem de erro, ou "" se estiver certo */
const REGRAS = {
  nome: (v) =>
    !v.trim() ? "Informe seu nome." : v.trim().split(/\s+/).length < 2 ? "Informe nome e sobrenome." : "",
  email: (v, campo) =>
    !v.trim() ? "Informe seu e-mail." : campo.validity.typeMismatch ? "Confira o e-mail. Exemplo: nome@email.com" : "",
  telefone: (v) => {
    const digitos = v.replace(/\D/g, "").length;
    return !digitos ? "Informe um telefone para contato." : digitos < 10 ? "O telefone precisa ter DDD e número." : "";
  },
  cidade: (v) => (!v.trim() ? "Informe sua cidade." : ""),
  assunto: (v) => (!v ? "Escolha o assunto." : ""),
  pet: (v, campo, form) => (form.assunto.value === "adocao" && !v ? "Escolha o pet que você quer adotar." : ""),
  moradia: (v, campo, form) =>
    form.assunto.value === "adocao" && !form.querySelector('[name="moradia"]:checked') ? "Conte onde você mora." : "",
  mensagem: (v) => (v.length > 500 ? "Use no máximo 500 caracteres." : "")
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-adocao");
  if (!form) return;

  const resumoErros = document.getElementById("resumo-erros");
  const sucesso = document.getElementById("sucesso");
  const botaoEnviar = document.getElementById("enviar");
  const termos = document.getElementById("termos");
  const blocoAdocao = document.getElementById("bloco-adocao");
  const contador = document.getElementById("contador-mensagem");
  const selectPet = form.pet;

  // preenche a lista de pets a partir dos dados
  selectPet.insertAdjacentHTML(
    "beforeend",
    PETS.map((p) => `<option value="${p.id}">${p.nome} (${p.especie}, ${p.cidade})</option>`).join("")
  );

  // chegou de um perfil? (contato.html?pet=amora&assunto=duvida)
  const parametros = new URLSearchParams(location.search);
  const petDaUrl = buscarPet(parametros.get("pet"));
  if (petDaUrl) selectPet.value = petDaUrl.id;
  form.assunto.value = parametros.get("assunto") || (petDaUrl ? "adocao" : "");
  mostrarPetEscolhido();

  /* ----- mostra ou esconde as perguntas de adoção ----- */
  function atualizarBlocoAdocao() {
    const adocao = form.assunto.value === "adocao";
    blocoAdocao.hidden = !adocao;
    // pet e moradia só são obrigatórios quando é adoção
    selectPet.required = adocao;
    form.querySelectorAll('[name="moradia"]').forEach((r) => (r.required = adocao));
  }
  atualizarBlocoAdocao();

  function mostrarPetEscolhido() {
    const caixa = document.getElementById("pet-escolhido");
    const pet = buscarPet(selectPet.value);
    caixa.hidden = !pet;
    if (pet) {
      caixa.innerHTML = `<img src="${pet.foto}" alt="" width="56" height="56" />
        <p><strong>${pet.nome}</strong><br />${pet.especie}, ${pet.idade} · responsável: ${pet.responsavel.nome}</p>`;
    }
  }

  /* ----- mostra/limpa o erro de um campo ----- */
  function validarCampo(nome) {
    const campo = form.elements[nome];
    const regra = REGRAS[nome];
    if (!campo || !regra) return true;

    const elemento = campo instanceof RadioNodeList ? campo[0] : campo;
    const mensagem = regra(campo.value || "", elemento, form);
    const erro = document.getElementById(`erro-${nome}`);
    erro.textContent = mensagem;

    const alvos = campo instanceof RadioNodeList ? [...campo] : [campo];
    alvos.forEach((c) => c.setAttribute("aria-invalid", mensagem ? "true" : "false"));
    return !mensagem;
  }

  // valida quando a pessoa sai do campo (não enquanto ainda está digitando)
  Object.keys(REGRAS).forEach((nome) => {
    const campo = form.elements[nome];
    const alvos = campo instanceof RadioNodeList ? [...campo] : [campo];
    alvos.forEach((c) => {
      c.addEventListener(c.type === "radio" ? "change" : "blur", () => validarCampo(nome));
      // se já estava com erro, some assim que corrigir
      c.addEventListener("input", () => {
        if (c.getAttribute("aria-invalid") === "true") validarCampo(nome);
      });
    });
  });

  form.telefone.addEventListener("input", () => {
    form.telefone.value = mascararTelefone(form.telefone.value);
  });

  form.assunto.addEventListener("change", atualizarBlocoAdocao);
  selectPet.addEventListener("change", mostrarPetEscolhido);

  form.mensagem.addEventListener("input", () => {
    contador.textContent = `${form.mensagem.value.length}/500`;
  });

  // botão "Enviar" só habilita depois de aceitar os termos (estado :disabled)
  termos.addEventListener("change", () => {
    botaoEnviar.disabled = !termos.checked;
  });

  /* ----- envio ----- */
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const invalidos = Object.keys(REGRAS).filter((nome) => !validarCampo(nome));

    if (invalidos.length) {
      resumoErros.hidden = false;
      resumoErros.querySelector("p").textContent =
        invalidos.length === 1 ? "Falta corrigir 1 campo." : `Falta corrigir ${invalidos.length} campos.`;
      const primeiro = form.elements[invalidos[0]];
      (primeiro instanceof RadioNodeList ? primeiro[0] : primeiro).focus();
      return;
    }

    resumoErros.hidden = true;
    const pet = buscarPet(selectPet.value);
    const pedido = {
      data: new Date().toLocaleDateString("pt-BR"),
      assunto: form.assunto.options[form.assunto.selectedIndex].text,
      pet: pet ? pet.nome : null,
      nome: form.nome.value.trim().split(" ")[0]
    };
    salvarPedido(pedido);

    sucesso.hidden = false;
    sucesso.querySelector("p").textContent = pet
      ? `Pedido enviado, ${pedido.nome}! ${pet.responsavel.nome} vai receber seus dados e responder em até 48 horas pelo telefone ou e-mail informado.`
      : `Mensagem enviada, ${pedido.nome}! Nossa equipe responde em até 48 horas.`;
    sucesso.focus();

    form.reset();
    botaoEnviar.disabled = true;
    contador.textContent = "0/500";
    form.querySelectorAll("[aria-invalid]").forEach((c) => c.removeAttribute("aria-invalid"));
    atualizarBlocoAdocao();
    mostrarPetEscolhido();
    listarPedidos();
  });

  /* ----- histórico de pedidos deste navegador ----- */
  function listarPedidos() {
    const lista = document.getElementById("lista-pedidos");
    const pedidos = lerPedidos();
    lista.innerHTML = pedidos.length
      ? pedidos
          .map((p) => `<li><strong>${p.pet ? `Adoção: ${p.pet}` : p.assunto}</strong> · enviado em ${p.data}</li>`)
          .join("")
      : "<li>Nenhum pedido enviado ainda.</li>";
  }
  listarPedidos();
});
