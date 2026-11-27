# Projeto: Adoteme

**Disciplina:** Projeto de Interface com Usuário UI UX
**Curso:** Análise e Desenvolvimento de Sistemas

**Integrantes:**
- Jeniffer Silva Chagas — 6924206914

**Site publicado (protótipo navegável):** https://jenichagas.github.io/adoteme-uiux-p2/
**Figma:** https://www.figma.com/design/cBK0lnEhJfxNLUaupqb5mv/adotepet  
**Vídeo de apresentação:** https://youtu.be/d_GglTeMDkc

Este trabalho continua a P1. Na P1 o Adoteme virou um site estático (HTML e CSS). Na P2 o site foi avaliado, testado e refinado: ganhou Design System documentado, interações com JavaScript, formulário com validação, favoritos salvos no navegador e correções de usabilidade e acessibilidade. A seção 9 lista cada mudança e o motivo.

---

## 1. Problema e escopo

**Público-alvo:** pessoas de 18 a 45 anos, em cidades da Grande Vitória (ES), que querem adotar um pet. Do outro lado estão os lares temporários, protetores independentes e ONGs que cuidam de animais resgatados.

**Dor identificada:** a adoção hoje acontece em grupos de WhatsApp e Facebook, cheios de anúncios sem filtro e sem informação de saúde. Quem quer adotar não sabe se o animal é vacinado ou castrado, nem o que acontece depois de demonstrar interesse. Quem cuida do animal perde tempo respondendo as mesmas perguntas.

**Solução proposta:** um site onde a pessoa:
- vê os pets **sem criar conta**, com busca e filtro por espécie;
- encontra no perfil de cada pet idade, saúde (vacina, castração, vermífugo) e quem é o responsável;
- salva favoritos para decidir com calma;
- pede a adoção por um formulário curto, sabendo antes quais são os próximos passos.

**Fora do escopo:**
- contas de usuário e login;
- envio real do formulário para um servidor (o pedido fica salvo no navegador, com `localStorage`);
- chat dentro do site (o contato é por telefone, e-mail ou WhatsApp);
- cadastro de pets pelos protetores;
- pagamentos e doações.

---

## 2. Pesquisa com usuários

### 2.1. Persona

**Laís Vicente, 29 anos.** Designer, trabalha em home office e mora sozinha em Cariacica (ES).
Já resgatou alguns animais de rua e hoje é lar temporário da gata Amora.

- **Objetivos:** achar um lar responsável para os animais que resgata; no futuro, adotar um segundo pet.
- **Dores:** não existe um canal confiável para divulgar; é difícil saber se o interessado é responsável; os processos de adoção costumam ser lentos e pouco claros.

A persona representa o lado de quem **divulga**. Do lado de quem **adota**, o teste da seção 9 trouxe dois perfis reais: o Lucas (24), que é direto e se guia pelo visual, e a Helena (38), que lê tudo com calma e quer certeza antes de agir.

### 2.2. Mapa de empatia

| Dimensão | Descrição |
|---|---|
| **Pensa e sente** | Quer garantir que o animal vá para um lar seguro. Tem medo de que a adoção não dê certo e o pet volte para a rua. |
| **Vê** | Grupos de Facebook e WhatsApp desorganizados, com anúncios de adoção sem filtro e sem verificação. |
| **Fala e faz** | Publica fotos e vídeos dos resgatados, conversa bastante antes de aprovar alguém e pede referências. |
| **Dores** | Processo lento, pouca visibilidade, muitas conversas ao mesmo tempo com perguntas repetidas. |
| **Ganhos** | Um lugar único e organizado, com o perfil completo do pet e pedidos de adoção que já chegam com as respostas importantes. |

### 2.3. Jornada do usuário (tarefa principal: adotar um pet)

1. **Descoberta:** entra na Home, entende a proposta pelo título e pela foto.
2. **Busca:** busca por nome ou cidade, ou toca numa categoria.
3. **Exploração:** compara os cards (foto, idade, cidade) e salva os favoritos.
4. **Avaliação:** abre o perfil e confere idade, saúde e quem é o responsável.
5. **Decisão:** lê “Como funciona a adoção” e toca em “Quero adotar”.
6. **Conversão:** preenche o formulário, que já vem com o pet escolhido, e recebe a confirmação com o prazo de resposta.

### 2.4. Requisitos funcionais

| Código | Requisito |
|---|---|
| RF01 | Listar os pets disponíveis com foto, nome, espécie, sexo, idade e cidade. |
| RF02 | Buscar pets por nome, espécie, cidade ou cor, ignorando acentos e maiúsculas. |
| RF03 | Filtrar por espécie (todos, gatos, cachorros, hamsters), junto com a busca. |
| RF04 | Mostrar o perfil de cada pet: atributos, saúde, descrição e responsável. |
| RF05 | Favoritar e desfavoritar um pet a partir de qualquer card ou do perfil. |
| RF06 | Listar os favoritos numa página própria, com contador no menu. |
| RF07 | Enviar pedido de adoção, dúvida, divulgação ou parceria por formulário validado. |
| RF08 | Preencher o formulário com o pet escolhido quando a pessoa vem do perfil. |
| RF09 | Mostrar os pedidos já enviados naquele navegador. |

### 2.5. Requisitos não funcionais

| Código | Requisito |
|---|---|
| RNF01 | Acessibilidade WCAG 2.1 nível AA (contraste, teclado, rótulos, foco visível). |
| RNF02 | Responsivo de 360px até desktop, sem rolagem horizontal. |
| RNF03 | Navegar e favoritar sem precisar de conta. |
| RNF04 | Funcionar abrindo o `index.html` direto, sem servidor, build ou dependências. |
| RNF05 | Todo o texto da interface em português do Brasil. |
| RNF06 | Imagens otimizadas: a pasta `assets/` tem 1,2 MB no total (na P1 eram 6,5 MB). |

---

## 3. Arquitetura da informação

### 3.1. Sitemap

```
Adoteme
├── Home (index.html)
│   ├── Busca ──────────────→ Pets (com a busca aplicada)
│   └── Categorias ─────────→ Pets (com o filtro aplicado)
├── Pets (pets.html)
│   └── Perfil do pet (pet.html?id=...)
│       ├── Ligar para o responsável
│       ├── Mandar mensagem ─→ Contato (assunto "dúvida", pet preenchido)
│       └── Quero adotar ────→ Contato (assunto "adoção", pet preenchido)
├── Favoritos (favoritos.html)
├── Sobre (sobre.html)
│   └── Como funciona (#como-funciona)
└── Contato (contato.html)
    ├── Formulário de adoção e contato (#formulario)
    └── Seus pedidos (histórico no navegador)
```

### 3.2. User flow: adotar um pet

```
[Home]
  │ busca por cidade OU toca em "Gatos"
  ▼
[Pets] ── nenhum resultado? ── [Estado vazio + "Limpar filtros"] ──┐
  │                                                                 │
  │ ♥ salva (opcional) ──→ [Favoritos] ─────────────────────────────┤
  ▼                                                                 │
[Perfil do pet] ◄───────────────────────────────────────────────────┘
  │ confere idade e saúde, lê "Como funciona a adoção"
  │ toca em "Quero adotar a Amora"
  ▼
[Formulário] (assunto e pet já preenchidos)
  │ marca o termo ─→ botão "Enviar" é liberado
  │ envia
  ├── campo inválido? ─→ [mensagem no campo + resumo + foco no 1º erro] ─→ corrige e envia de novo
  ▼
[Confirmação: "Fulano vai responder em até 48 horas"] ─→ pedido aparece em "Seus pedidos"
```

---

## 4. Wireframes

Os wireframes e a identidade visual foram feitos no Figma, no projeto do TCC "Adoteme":

**Figma:** https://www.figma.com/design/cBK0lnEhJfxNLUaupqb5mv/adotepet  
**Vídeo de apresentação:** https://youtu.be/d_GglTeMDkc

O Figma tem as telas do app (abertura, login, home, favoritos, detalhe, chat e perfil). O site adapta essas telas para o desktop. Ele mantém a hierarquia do app: foto grande no topo, nome e etiqueta da espécie, atributos em quadros e o responsável no fim. Também aplica:

- **Grid:** container de até 1120px. Os cards de pet usam `grid-template-columns: repeat(auto-fill, minmax(230px, 1fr))`, que vira 1 coluna no celular e até 4 no desktop.
- **Hierarquia visual:** um único botão primário (roxo e preenchido) por área. As ações secundárias usam contorno.
- **Gestalt:**
  - **proximidade:** atributos agrupados em quadros;
  - **similaridade:** todos os cards e chips seguem o mesmo padrão;
  - **região comum:** o bloco "Como funciona a adoção" fica numa caixa de fundo próprio, junto com o botão.

---

## 5. Design visual e componentes

O Design System está documentado e funcionando em **[`documentacao/design-system.html`](https://jenichagas.github.io/adoteme-uiux-p2/documentacao/design-system.html)** (no site publicado). A página usa o CSS real do site.

### 5.1. Tokens (`css/tokens.css`)

**Cores**

| Token | Valor | Contraste com branco | Uso |
|---|---|---|---|
| `--color-primary` | `#7262A6` | 5,23:1 | Botões e destaques |
| `--color-primary-dark` | `#5F4F8A` | 7,07:1 | Hover, links e foco |
| `--color-primary-light` | `#EDE9F7` | – | Fundos de tag e chip |
| `--color-text` | `#2E2A3D` | 13,86:1 | Títulos e texto |
| `--color-text-muted` | `#5C566F` | 6,96:1 | Texto secundário |
| `--color-border-strong` | `#8C86A3` | 3,47:1 | Borda de campo (componente de interface, mínimo 3:1) |
| `--color-success` | `#236B43` | 6,45:1 | Saúde em dia, envio ok |
| `--color-error` | `#C9302C` | 5,33:1 | Erros de formulário |
| `--color-heart` | `#E8544E` | 3,61:1 | Ícone de favorito (gráfico, mínimo 3:1) |

**Tipografia:**
- Fontes: **Poppins** (600 e 700) nos títulos e botões; **Nunito Sans** (400, 600 e 700) no texto.
- Escala: `--text-xs` 13px, `--text-sm` 14px, `--text-md` 16px, `--text-lg` 1,15rem, `--text-xl` e `--text-2xl` com `clamp()`.

**Espaçamento:** escala de 4px, de `--space-1` (4px) a `--space-7` (48px).

**Raios:**
- `--radius-sm`: 8px
- `--radius-md`: 16px
- `--radius-lg`: 28px
- `--radius-pill`: cápsula

### 5.2. Componentes reutilizáveis (`css/componentes.css`)

| Componente | Variações e estados |
|---|---|
| Botão `.btn` | `--primary`, `--outline`, `--light`, `--sm`, `--block`; estados `:hover`, `:focus-visible` e `:disabled` |
| Card de pet `.pet-card` | Gerado por uma função só (`cardPetHTML`), usada na Home, em Pets, no Perfil e em Favoritos |
| Botão de favoritar `.favorite-btn` | `aria-pressed="false"` (coração vazio) ou `"true"` (coração cheio) |
| Chip de filtro `.filter-chip` | `aria-pressed` marca o filtro ativo |
| Chip de categoria `.category-chip` | Ícone e texto |
| Selo de saúde `.health-badge` | `--ok` (verde, com ✓) e `--pending` (tracejado, com relógio) |
| Campo `.form-field` | Normal, `:hover`, `:focus-visible`, `[aria-invalid="true"]` (erro) e `:user-valid` (válido) |
| Alerta `.alert` | `--success`, `--error` e `--info` |
| Estado vazio `.empty-state` | Sem resultado na busca, sem favoritos ou pet não encontrado |
| Aviso flutuante `.toast` | Confirma que salvou ou removeu um favorito |
| Tabela `.data-table` | `caption`, `thead`, `tbody` e `tfoot`, com rolagem própria no celular |

---

## 6. Protótipo interativo

**Link:** https://jenichagas.github.io/adoteme-uiux-p2/

O protótipo é o próprio site publicado no GitHub Pages: tudo nele é clicável. Os fluxos implementados são:

1. **Encontrar um pet:** Home → busca ou categoria → Pets já filtrado. Na página Pets, a lista filtra enquanto você digita e com os chips de espécie. Os filtros ficam na URL, então dá para voltar e compartilhar o link.
2. **Conhecer o pet:** card → perfil (`pet.html?id=nala`) com idade, saúde, descrição e responsável. Abaixo aparecem outros pets.
3. **Salvar favoritos:** coração em qualquer card ou no perfil → aviso de confirmação → contador no menu → página Favoritos. Lá, desfavoritar tira o card na hora, e com a lista vazia aparece uma mensagem com um atalho para a lista de pets.
4. **Pedir a adoção:** "Quero adotar" no perfil → formulário com o assunto e o pet já preenchidos → validação → confirmação com o nome do responsável e o prazo → o pedido aparece em "Seus pedidos".
5. **Tirar dúvida ou divulgar:** "Mandar mensagem" no perfil, "Quero divulgar um pet" na Home ou "Fale com a gente" em Sobre. Cada um abre o formulário com o assunto certo.

O protótipo original de alta fidelidade (app) continua no Figma, no link da seção 4.

**Capturas de tela** (pasta `documentacao/capturas/`):

| Home | Pets filtrado por gatos |
|---|---|
| ![Home](documentacao/capturas/home.jpg) | ![Pets](documentacao/capturas/pets.jpg) |

| Perfil do pet | Formulário de adoção |
|---|---|
| ![Perfil](documentacao/capturas/perfil.jpg) | ![Formulário](documentacao/capturas/formulario.jpg) |

Perfil no celular (390px):

![Perfil no celular](documentacao/capturas/celular-perfil.jpg)

---

## 7. Implementação

### 7.1. Estrutura de arquivos

```
262.uiux.p2/
├── README.md
├── index.html          → Home: hero, busca, banner, categorias, pets em destaque
├── pets.html           → Catálogo com busca, filtro por espécie e tabela-resumo
├── pet.html            → Perfil do pet (lê ?id= da URL)
├── favoritos.html      → Pets salvos
├── sobre.html          → Números, como funciona e valores
├── contato.html        → Formulário de adoção/contato e histórico de pedidos
├── css/
│   ├── reset.css       → Zera diferenças entre navegadores (box-sizing etc.)
│   ├── tokens.css      → Custom properties: cores, tipografia, espaço, raio
│   ├── base.css        → Elementos HTML puros, foco, .sr-only, skip link
│   ├── layout.css      → Macro layout: container, header, grids, rodapé
│   ├── componentes.css → Micro layout: botões, cards, chips, formulário...
│   └── responsivo.css  → Media queries (mobile first, 600px e 768px)
├── js/
│   ├── dados.js        → Dados de exemplo dos 5 pets
│   ├── app.js          → Menu, favoritos (localStorage), card, aviso
│   ├── home.js         → Pets em destaque
│   ├── catalogo.js     → Busca e filtro
│   ├── detalhe.js      → Perfil do pet
│   ├── favoritos.js    → Página de favoritos
│   └── formulario.js   → Validação, máscara de telefone e envio
├── assets/img/         → Fotos e ícones
└── documentacao/
    ├── design-system.html → Tokens e componentes (Dev Handoff)
    └── capturas/          → Prints das telas
```

### 7.2. Decisões técnicas

- **HTML semântico:** cada página tem `header`, `nav`, `main`, `section`, `article` (card de pet), `aside` (pedidos) e `footer`. Os títulos seguem de h1 a h3 sem pular nível. O perfil usa `dl` para os atributos, `ol` para os passos e a tabela tem `caption`, `thead`, `tbody`, `tfoot` e `scope`.
- **CSS em 6 arquivos, na ordem da cascata:** reset → tokens → base → layout → componentes → responsivo. Os componentes só usam tokens, então trocar uma cor no `tokens.css` muda o site inteiro.
- **Flexbox e Grid:** Grid para a estrutura (hero, grade de cards, duas colunas do contato, rodapé). Flexbox para o alinhamento interno (cabeçalho, card, chips, botões).
- **Mobile first:** o CSS base é o layout de celular. Em `min-width: 600px` e `min-width: 768px` as colunas abrem. Classes de componente com modificador (`.btn--primary`), no estilo BEM.
- **JavaScript sem bibliotecas:** scripts comuns (não módulos), para o site funcionar abrindo o arquivo direto, sem servidor. Os cliques nos corações usam **delegação de eventos**: um único listener no documento atende todos os cards, inclusive os criados depois.
- **Filtros na URL:** `pets.html?busca=vila&especie=Gato`. O botão voltar funciona, dá para compartilhar o link e a Home envia a pessoa direto para a lista filtrada.
- **Sem JavaScript:** as listas mostram um aviso em `<noscript>`. A busca da Home é um formulário GET comum.

### 7.3. Recursos utilizados

**localStorage** (permitido pelo enunciado). Não foi usada API externa.

| Chave | Conteúdo |
|---|---|
| `adoteme:favoritos` | Lista de ids dos pets favoritos, ex.: `["nina","rex"]` |
| `adoteme:pedidos` | Últimos 10 pedidos enviados (data, assunto, pet e primeiro nome) |

A leitura fica dentro de `try/catch` e confere se o valor é uma lista. Ids que não existem mais são descartados. Se o `localStorage` estiver bloqueado (navegação privada), o site continua funcionando, só não guarda os dados.

---

## 8. Usabilidade e acessibilidade

**Nível WCAG alvo: 2.1 AA.**

| Verificação | Como foi feita | Resultado |
|---|---|---|
| Contraste de texto (1.4.3) | Cálculo da razão de contraste WCAG para cada par de cores dos tokens | Todos os textos ≥ 4,5:1. O menor é o roxo dos botões, com 5,23:1 |
| Contraste de componentes (1.4.11) | Mesmo cálculo para bordas e ícones | Borda de campo 3,47:1, coração 3,61:1 (mínimo 3:1) |
| Navegação por teclado (2.1.1) | Percorrer todas as páginas só com Tab, Shift+Tab, Enter, Espaço e Esc | Tudo é alcançável. O menu do celular abre com Enter e fecha com Esc, devolvendo o foco ao botão |
| Foco visível (2.4.7) | `:focus-visible` com contorno de 3px em tudo que é interativo | Visível em fundo claro e escuro (no rodapé o contorno fica branco) |
| Pular para o conteúdo (2.4.1) | Primeiro Tab da página | Aparece o link "Pular para o conteúdo" |
| Textos alternativos (1.1.1) | Revisão de cada `<img>` | Fotos de pets descritas. Ícones e imagens decorativas com `alt=""` |
| Rótulos e erros (3.3.1, 3.3.2) | Cada campo tem `<label for>`. Erros em texto, ligados ao campo por `aria-describedby`, com `aria-invalid` | O erro não depende só da cor: tem borda grossa, ícone ⚠ e texto |
| Mensagens de status (4.1.3) | `role="status"` na contagem de resultados, no aviso de favorito e na confirmação de envio | O leitor de tela anuncia sem tirar o foco do lugar |
| Estados de botões (4.1.2) | `aria-pressed` nos corações e filtros, `aria-expanded` no menu, `aria-current="page"` no link da página atual | O estado é lido, não só mostrado |
| Área de toque (2.5.8) | Botões, corações e campos com no mínimo 44px | OK |
| Movimento (2.3.3) | `prefers-reduced-motion` | Desliga transições e rolagem suave |
| Zoom e celular (1.4.10) | Telas testadas com 390px e 1280px de largura | Sem rolagem horizontal. A tabela rola dentro da própria caixa |
| Idioma (3.1.1) | `<html lang="pt-BR">` e textos revisados | Todo o texto em português |

---

## 9. Testes e refinamento

### 9.1. Método

O refinamento juntou três fontes:

1. **Avaliação heurística do site da P1**, feita pela autora com as 10 heurísticas de Nielsen, página por página.
2. **Teste com 2 usuários do mesmo produto.** Em novembro de 2026, o Lucas (24 anos) e a Helena (38 anos) testaram, pelo WhatsApp, o protótipo do Adoteme no Figma, com as mesmas telas e textos que o site recriou. Eles responderam 5 tarefas: ver os pets, achar vacina e idade da Amora, falar com a dona, dizer o que acontece ao tocar em "Adote-me" e achar os pets salvos. Depois deram uma nota de 1 a 5. **Atenção:** o teste foi feito no protótipo do app, não neste site. Aqui entram só os achados que valem para o site, porque o problema está no conteúdo e no fluxo, que são os mesmos.
3. **Verificação técnica de acessibilidade:** cálculo de contraste, navegação por teclado e leitura do código (tabela da seção 8).

### 9.2. Achados

| # | Achado | Fonte | Gravidade (Nielsen) |
|---|---|---|---|
| A1 | Idade e saúde do pet não aparecem como informação própria. "Castrada e vacinada" estava escondido no meio do texto. Nenhum dos dois usuários conseguiu responder a tarefa de vacina e idade. | Teste (Lucas e Helena) | 3 – grave |
| A2 | Texto secundário claro e pequeno (`#726D85`, rótulos com 11 e 12px). Os dois reclamaram, e o Lucas leu errado o nome da responsável. | Teste | 3 – grave |
| A3 | O "Adote-me" não diz o que acontece depois. Os dois esperavam um formulário de adoção, mas o botão levava a um formulário genérico de contato. | Teste | 3 – grave |
| A4 | Mistura de inglês e português ("Adopt pet", "Pet categorias"). | Teste e heurística | 2 |
| A5 | Telefone e mensagem do responsável eram só ícones, sem texto. | Teste e heurística | 2 |
| A6 | Todos os botões "Ver perfil" abriam a mesma página (Amora). | Heurística | 3 – grave |
| A7 | Coração e filtros não faziam nada, e não existia lugar para ver os salvos. | Heurística | 3 – grave |
| A8 | Formulário sem validação em português e sem confirmação de envio. O login e os botões de rede social não tinham função. | Heurística | 2 |
| A9 | Acessibilidade: borda dos campos com contraste de 1,26:1; o texto alternativo da foto principal descrevia um gato, mas a foto é de um cachorro; o menu do celular não informava se estava aberto; títulos escondidos com `left: -9999px`; estilos inline no HTML. | Verificação técnica | 2 |

### 9.3. Correções

| # | Correção | Resolve |
|---|---|---|
| M1 | Perfil com idade nos atributos e uma seção **Saúde** com selos (✓ Vacinada, ✓ Castrada, ◷ Castração agendada). O card também mostra sexo e idade. | A1 |
| M2 | Token `--color-text-muted` escurecido para `#5C566F` (6,96:1) e tamanho mínimo de 13px. | A2 |
| M3 | Caixa **"Como funciona a adoção"** com os 3 próximos passos, logo acima do botão, que agora diz **"Quero adotar a Amora"**. O formulário já abre com o assunto e o pet preenchidos e mostra a foto do pet escolhido. | A3 |
| M4 | Todos os textos em português: "Pets para adoção", "Categorias", "Responsável". | A4 |
| M5 | Botões com texto: **"Ligar"** e **"Mandar mensagem"**. | A5 |
| M6 | Um perfil por pet (`pet.html?id=`), gerado a partir dos dados. | A6 |
| M7 | Favoritos funcionando, salvos no `localStorage`, com aviso, contador no menu e página **Favoritos**. Busca e filtros funcionando, com o resultado anunciado. | A7 |
| M8 | Validação campo a campo, máscara de telefone, resumo de erros com foco no primeiro campo errado, botão liberado só depois de aceitar o termo, confirmação e histórico. Login removido, porque contas estão fora do escopo. | A8 |
| M9 | Borda de campo `#8C86A3` (3,47:1), textos alternativos refeitos olhando cada foto, menu com `aria-expanded` e Esc, classe `.sr-only` no lugar do `left: -9999px`, zero estilos inline. | A9 |

### 9.4. Revalidação

| Achado | Como foi revalidado | Resultado |
|---|---|---|
| A1 | Refeita a tarefa "a Amora é vacinada e quantos anos tem?" no site | Resposta visível sem rolar no desktop: "8 meses" nos atributos e os selos de saúde logo abaixo |
| A2 | Contraste recalculado | 4,58:1 → 6,44:1 no fundo lilás e 4,95:1 → 6,96:1 no branco |
| A3 | Fluxo Perfil → Quero adotar → Enviar percorrido | O formulário abre preenchido e a confirmação diz quem responde e em quanto tempo |
| A6 e A7 | Teste de cada card, coração e filtro | Cada card abre o perfil certo. Os favoritos continuam salvos depois de recarregar a página |
| A8 | Envio com campos vazios e inválidos, e depois válidos | 5 erros mostrados, foco no primeiro, envio aceito depois da correção |
| A9 | Navegação só com teclado e telas de 390px | Sem problemas encontrados |

**Próximo passo:** repetir as tarefas de vacina/idade e de adoção com o Lucas e a Helena no site publicado, para confirmar com usuários o que a revalidação técnica já mostrou.

---

## 10. Como executar

**Opção 1 (mais simples):** abra o arquivo `index.html` no navegador, com dois cliques. Não precisa instalar nada.

**Opção 2:** no VS Code, clique com o botão direito no `index.html` → **Open with Live Server**.

**Opção 3:** acesse a versão publicada: https://jenichagas.github.io/adoteme-uiux-p2/

Para ver o Design System, abra `documentacao/design-system.html`.
Para voltar ao estado inicial (sem favoritos e sem pedidos), limpe os dados do site no navegador.

---

## 11. Referências

- Protótipo original no Figma: *adotepet*, TCC da autora. https://www.figma.com/design/cBK0lnEhJfxNLUaupqb5mv/adotepet
- NIELSEN, J. *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/
- W3C. *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/TR/WCAG21/
- W3C. *Understanding Contrast (Minimum)* e fórmula de razão de contraste. https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum
- MDN Web Docs: HTML, CSS (Flexbox, Grid, custom properties, `:focus-visible`, `:user-valid`), Web Storage API e ARIA. https://developer.mozilla.org/pt-BR/
- Google Fonts: Poppins e Nunito Sans. https://fonts.google.com
- Fotos: as mesmas da P1, de bancos de imagens gratuitos (Freepik e Pexels), otimizadas para a web.
- Material da disciplina 262.UIUX: Projeto de Interface com Usuário (aulas 1 a 14).
