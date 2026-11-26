/* dados.js — dados de exemplo dos pets (fictícios).
   Num sistema real viriam de uma API; aqui ficam num array para o site
   funcionar abrindo o index.html direto no navegador, sem servidor. */

const PETS = [
  {
    id: "amora",
    nome: "Amora",
    especie: "Gato",
    sexo: "Fêmea",
    idade: "8 meses",
    cor: "Branca e tigrada",
    raca: "SRD",
    peso: "1,2 kg",
    cidade: "Cariacica",
    distancia: "2,5 km",
    foto: "assets/img/amora.png",
    alt: "Amora, gata branca com manchas tigradas e olhos verdes, olhando para cima",
    saude: [
      { item: "Vacinada", ok: true },
      { item: "Castrada", ok: true },
      { item: "Vermifugada", ok: true }
    ],
    responsavel: { nome: "Laís Vicente", papel: "Lar temporário", foto: "assets/img/responsavel-lais.jpg", telefone: "+5527988887777" },
    descricao:
      "Foi resgatada ainda filhote e hoje vive segura em lar temporário. É dócil, ronrona com qualquer carinho e adora tirar uma soneca no colo. Convive bem com outros gatos."
  },
  {
    id: "nina",
    nome: "Nina",
    especie: "Gato",
    sexo: "Fêmea",
    idade: "2 anos",
    cor: "Tigrada",
    raca: "SRD",
    peso: "3,1 kg",
    cidade: "Serra",
    distancia: "14 km",
    foto: "assets/img/nina.png",
    alt: "Nina, gata tigrada cinza e marrom, sentada de corpo inteiro",
    saude: [
      { item: "Vacinada", ok: true },
      { item: "Castrada", ok: true },
      { item: "Vermifugada", ok: true }
    ],
    responsavel: { nome: "Carla Mendes", papel: "Protetora independente", telefone: "+5527988881111" },
    descricao:
      "Calma e observadora, gosta de janelas e de dormir perto das pessoas. Ideal para apartamento e para quem passa o dia em casa."
  },
  {
    id: "nala",
    nome: "Nala",
    especie: "Gato",
    sexo: "Fêmea",
    idade: "1 ano",
    cor: "Branca com manchas",
    raca: "SRD",
    peso: "2,4 kg",
    cidade: "Vila Velha",
    distancia: "9 km",
    foto: "assets/img/nala.png",
    alt: "Nala, gata branca com manchas tigradas, usando uma bandana amarela e miando",
    saude: [
      { item: "Vacinada", ok: true },
      { item: "Castração agendada", ok: false },
      { item: "Vermifugada", ok: true }
    ],
    responsavel: { nome: "Bruno Alves", papel: "Lar temporário", telefone: "+5527988882222" },
    descricao:
      "Brincalhona e curiosa, adora bolinhas e caixas de papelão. A castração já está agendada e o custo é coberto pelo lar temporário."
  },
  {
    id: "rex",
    nome: "Rex",
    especie: "Cachorro",
    sexo: "Macho",
    idade: "3 anos",
    cor: "Caramelo",
    raca: "SRD",
    peso: "12 kg",
    cidade: "Vitória",
    distancia: "6 km",
    foto: "assets/img/rex.webp",
    alt: "Rex, cachorro caramelo deitado de barriga para cima no chão",
    saude: [
      { item: "Vacinado", ok: true },
      { item: "Castrado", ok: true },
      { item: "Vermifugado", ok: true }
    ],
    responsavel: { nome: "ONG Focinho Feliz", papel: "ONG parceira", telefone: "+5527988883333" },
    descricao:
      "Companheiro e cheio de energia, anda bem na guia e aprende rápido. Precisa de espaço para gastar energia e de passeios diários."
  },
  {
    id: "sabrina",
    nome: "Sabrina",
    especie: "Hamster",
    sexo: "Fêmea",
    idade: "6 meses",
    cor: "Preta",
    raca: "Sírio",
    peso: "120 g",
    cidade: "Vila Velha",
    distancia: "9 km",
    foto: "assets/img/sabrina.jpeg",
    alt: "Sabrina, hamster de pelagem escura",
    saude: [{ item: "Avaliada por veterinário", ok: true }],
    responsavel: { nome: "Bruno Alves", papel: "Lar temporário", telefone: "+5527988882222" },
    descricao:
      "Tranquila e acostumada a ser pega no colo. Vai junto com a gaiola, a roda de exercício e o estoque de ração do primeiro mês."
  }
];

/* busca um pet pelo id (ou devolve undefined) */
function buscarPet(id) {
  return PETS.find((pet) => pet.id === id);
}
