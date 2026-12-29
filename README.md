# Bilingual Portfolio — Kauan Pedrosa

Portfólio pessoal bilíngue (português/inglês) e responsivo, construído apenas
com HTML, CSS e JavaScript puro — sem frameworks, sem etapa de build e sem
dependências externas.

**Demo online:** https://kauanpedrosa.github.io/bilingual-portfolio/

![Tela inicial do portfólio](docs/screenshot.png)

## Problema que resolve

Quem busca uma oportunidade como desenvolvedor júnior precisa apresentar seus
projetos de forma rápida e legível para recrutadores brasileiros e também em
inglês. Este projeto é uma página única que reúne apresentação, projetos em
destaque e contato, com troca de idioma instantânea na própria página (sem
recarregar e sem versões duplicadas do site) e layout que se adapta a
celulares, tablets e desktops.

## Tecnologias

- **HTML5** semântico (`header`, `nav`, `main`, `section`, `article`, `footer`, `dialog`)
- **CSS3** puro: variáveis, Flexbox, Grid, media queries e `clamp()` para tipografia fluida
- **JavaScript** puro (vanilla): manipulação de DOM, eventos e `localStorage`

Nenhuma biblioteca ou framework é utilizado.

## Funcionalidades

- **Alternância de idioma PT/EN**: o botão no cabeçalho troca todos os textos
  da interface — incluindo título da aba, descrição da página, rótulos de
  acessibilidade (`aria-label`) e o conteúdo do diálogo de detalhes — e
  atualiza o atributo `lang` do documento.
- **Persistência da preferência**: o idioma escolhido é salvo em
  `localStorage` (chave `portfolio-language`) e restaurado na próxima visita.
  Se o armazenamento estiver bloqueado, a página continua funcionando e a
  troca vale apenas para aquela visita.
- **Layout responsivo**: grade de projetos em 3 colunas no desktop, 2 em
  telas médias (≤ 800px) e 1 em telas pequenas (≤ 560px); seção "Sobre" em
  duas colunas que empilha no mobile; navegação do cabeçalho que se ajusta
  (espaçamento e tamanho de fonte menores, com quebra de linha se necessário)
  sem menu hambúrguer.
- **Filtros por categoria**: botões *Todos*, *Front-end*, *JavaScript* e
  *Python* mostram/ocultam os cards de projeto, com estado ativo indicado
  visualmente e via `aria-pressed`, e resultado anunciado para leitores de
  tela por uma região `aria-live`.
- **Detalhes do projeto em diálogo acessível**: cada card abre um `<dialog>`
  nativo com título, tecnologias e descrição no idioma atual. É totalmente
  operável por teclado: `Tab` navega, `Enter`/`Espaço` abre, `Esc` fecha e o
  foco retorna ao botão que abriu o diálogo (comportamento nativo do
  `showModal()`). Clicar fora do diálogo também o fecha.
- **Acessibilidade básica**: link "pular para o conteúdo", foco visível ao
  navegar por teclado, seções com âncoras que compensam o cabeçalho fixo e
  respeito a `prefers-reduced-motion` (desativa a rolagem suave).

## Estrutura do projeto

```
bilingual-portfolio/
├── index.html   # Estrutura e conteúdo da página (textos em PT como padrão)
├── styles.css   # Tema, layout responsivo e estados de foco/hover
├── script.js    # Traduções PT/EN, filtros, diálogo e persistência de idioma
└── README.md    # Este arquivo
```

Os textos traduzíveis são marcados no HTML com `data-i18n` (conteúdo) e
`data-i18n-aria` (rótulos de acessibilidade); as traduções ficam no objeto
`translations` em `script.js`. Os dados do diálogo de detalhes ficam no array
`projects`, no mesmo arquivo, na mesma ordem dos botões `data-project`.

## Requisitos

- Um navegador moderno com suporte a `<dialog>`/`showModal()` e
  `localStorage` (versões atuais de Chrome, Edge, Firefox e Safari).
- Nada para instalar: não há dependências nem etapa de build.

## Como executar

Opção 1 — abrir o arquivo diretamente:

1. Baixe ou clone esta pasta.
2. Abra `index.html` no navegador (duplo clique ou arrastar para a janela).

Opção 2 — servir localmente (recomendado para testar como em produção):

```bash
cd bilingual-portfolio
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador.

## Exemplos de uso

- **Trocar o idioma**: clique no botão **EN**/**PT** no canto superior
  direito. Recarregue a página: o idioma escolhido é mantido.
- **Filtrar projetos**: clique em **Python** para ver só o card *Python
  Pipeline*; clique em **Todos** para voltar a exibir os três projetos.
- **Ver detalhes por teclado**: pressione `Tab` até o botão *Ver detalhes* de
  um projeto, `Enter` para abrir o diálogo e `Esc` para fechar.
- **Navegar pelas seções**: use os links *Sobre*, *Projetos* e *Contato* no
  cabeçalho, ou o link *Explorar projetos* na seção inicial.

## Como personalizar

- **Contato**: e-mail, GitHub e LinkedIn reais do autor já estão na seção de
  contato em `index.html`; ajuste os links se mudarem.
- **Textos**: edite os dois idiomas no objeto `translations` em `script.js`
  e o texto padrão em português em `index.html`.
- **Projetos**: ajuste os cards em `index.html` (categoria em
  `data-category`) e os detalhes correspondentes no array `projects` em
  `script.js`, mantendo a ordem dos índices `data-project`.
- **Cores e layout**: altere as variáveis em `:root` no início de
  `styles.css` (fundo, painel, texto e cor de destaque).

## Limitações conhecidas

- O conteúdo é estático e editado manualmente no código; não há CMS, backend
  nem formulário de contato (o contato é um link `mailto:`).
- A preferência de idioma é salva por navegador/dispositivo, sem sincronização.
- A fonte `Inter` é apenas preferida na pilha de fontes: se não estiver
  instalada no dispositivo, o navegador usa a fonte do sistema, pois nenhuma
  fonte externa é carregada.
