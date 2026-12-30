# Tuisti UI

Design system da CS Tech. [Conheça o portfólio](https://cstechportifolio.vercel.app/).

![Visão geral](docs/demo.png)

## Demonstração

| Formulários | Dados |
|---|---|
| ![Formulários](docs/formularios.png) | ![Dados](docs/dados.png) |
| **Navegação** | **Retorno** |
| ![Navegação](docs/navegacao.png) | ![Retorno](docs/feedback.png) |
| **Blocos** | **Tema escuro** |
| ![Blocos](docs/blocos.png) | ![Tema escuro](docs/escuro.png) |

## Sobre

Biblioteca em CSS e JavaScript puro. Sem build e sem dependências: funciona em HTML, PHP, React, Vue e afins.

> **Identidade provisória.** As cores e a fonte são uma proposta. Para aplicar a marca oficial, edite `css/tokens.css`.

## 1. Instalação

Requer Node.js e um empacotador (Vite, Next.js, webpack etc.).

**Pelo arquivo do pacote** (funciona sem publicar). Copie `tuisti-ui-1.0.0.tgz` para a pasta do seu app e rode:

```bash
npm install ./tuisti-ui-1.0.0.tgz
```

**Pelo registro npm**, somente depois de publicado (veja a seção "Publicar"):

```bash
npm install tuisti-ui
```

### Usar no app
No arquivo de entrada (`main.js`, `main.jsx` etc.):

```js
import 'tuisti-ui/css';
import { toast } from 'tuisti-ui';
```
```html
<button class="t-btn t-btn--primary" id="salvar">Salvar</button>
```
```js
document.getElementById('salvar').onclick = () => toast('Salvo', { type: 'ok' });
```

**React (Vite):** importe as duas linhas em `main.jsx` e use `className="t-btn"`.

**Next.js (App Router):** importe o CSS em `app/layout.jsx`. Os comportamentos precisam rodar no navegador:

```jsx
// app/tuisti.jsx
'use client';
import 'tuisti-ui';
export default function Tuisti() { return null; }
```
Coloque `<Tuisti />` dentro do `<body>` e use `suppressHydrationWarning` no `<html>`, porque o tema é aplicado no navegador.

**Sem empacotador:** copie `dist/tuisti.css` e a pasta `js/` e use `<link>` e `<script defer>` (`tuisti.js` primeiro).

### O que saber antes
- O CSS altera estilos globais (`body`, títulos, links). Teste ao adicionar em um app que já tem estilo.
- A fonte Schibsted Grotesk não vem no pacote. Sem o `<link>` abaixo, usa a fonte do sistema.
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600;700;800&display=swap">
```
- Tabelas com busca criadas depois do carregamento precisam de `refresh()`.
- Funções disponíveis: `toast`, `setTheme`, `selectTab`, `refresh`.

### Publicar
Na pasta do projeto, com uma conta npm:
```bash
npm login
npm publish
```
O pacote publicado no registro público pode ser baixado por qualquer pessoa. A licença está como `UNLICENSED`; ajuste antes, se quiser liberar o uso.

## 2. Princípios
- **Sobriedade:** superfícies planas, bordas finas, sombra só no que flutua.
- **Canto Tuisti:** o canto superior direito é mais amplo (`--t-shape`). É a assinatura.
- **Traço sinal:** o âmbar marca onde a pessoa está (menu, aba, etapa, página). Não use como enfeite.
- **Um botão primário** por área de decisão.

## 3. Tokens

| Token | Uso |
|---|---|
| `--t-tinta`, `--t-petroleo`, `--t-sinal` | cores da marca |
| `--t-bg`, `--t-surface`, `--t-surface-2` | fundos |
| `--t-text`, `--t-muted` | textos |
| `--t-border`, `--t-control` | divisórias e contorno de controles |
| `--t-primary`, `--t-on-primary` | ação principal |
| `--t-ok`, `--t-warn`, `--t-danger`, `--t-info` | estados |
| `--t-xs` a `--t-2xl` | tamanhos de texto |
| `--t-1` a `--t-7` | espaçamento |

Use sempre tokens no seu CSS, nunca cores fixas:

```css
.fatura { border-top: 1px solid var(--t-border); padding: var(--t-4); }
```

Tema escuro: `<html data-theme="dark">` ou um botão com `data-t-theme`. A escolha fica salva no navegador.
Densidade compacta: `data-density="compact"` em qualquer contêiner.

## 4. Layout
`.t-container`, `.t-stack` (coluna), `.t-row` (linha que quebra), `.t-between`, `.t-grid` (colunas automáticas), `.t-shell` (menu lateral + conteúdo).

```html
<div class="t-shell">
  <aside class="t-sidebar"><nav class="t-nav"><a href="/" aria-current="page">Início</a></nav></aside>
  <main class="t-container t-stack">...</main>
</div>
```

## 5. Componentes

### Botões
Variantes: `--primary`, `--danger`, `--ghost`. Tamanhos: `--sm`, `--lg`. Grupo: `.t-btn-group`.
```html
<button class="t-btn t-btn--primary">Salvar</button>
<button class="t-btn" aria-busy="true" disabled>Salvando</button>
```

### Formulários
`.t-input`, `.t-select`, `.t-textarea`, `.t-range`, `.t-check`, `.t-switch`.
```html
<label class="t-field">
  <span class="t-label">E-mail</span>
  <input class="t-input" type="email" aria-invalid="true" aria-describedby="e">
  <span class="t-error" id="e">Informe um e-mail com domínio.</span>
</label>
<label class="t-check"><input type="checkbox" class="t-switch" role="switch">Avisos</label>
```

### Cartão, indicador, selo e alerta
```html
<div class="t-card t-card--accent t-stat">Chamados<strong>18</strong></div>
<span class="t-badge t-badge--ok">Ativo</span>
<div class="t-alert t-alert--danger" role="alert">Não foi possível salvar. Tente novamente.</div>
```

### Tabela
```html
<div class="t-table-wrap"><table class="t-table">
  <tr><th>Item</th><th class="t-num">Valor</th></tr>
  <tr><td>Licença</td><td class="t-num">120</td></tr>
</table></div>
```

### Navegação
```html
<header class="t-navbar"><a class="t-brand" href="/">Tuisti</a></header>
<nav class="t-breadcrumb" aria-label="Trilha"><ol><li><a href="/">Início</a></li><li>Chamados</li></ol></nav>
<ul class="t-pagination"><li><a class="t-btn" href="?p=1" aria-current="page">1</a></li></ul>
<ol class="t-steps"><li>Dados</li><li aria-current="step">Revisão</li></ol>
```

### Abas
Setas, Home e End funcionam pelo teclado.
```html
<div class="t-tablist" role="tablist">
  <button class="t-tab" role="tab" id="a" aria-controls="pa" aria-selected="true">Perfil</button>
  <button class="t-tab" role="tab" id="b" aria-controls="pb" aria-selected="false" tabindex="-1">Avisos</button>
</div>
<div id="pa" role="tabpanel" aria-labelledby="a">...</div>
<div id="pb" role="tabpanel" aria-labelledby="b" hidden>...</div>
```

### Modal, painel lateral e menu
`data-t-open="id"` abre e `data-t-close` fecha. Esc e clique fora também fecham o modal.
```html
<button class="t-btn" data-t-open="m">Abrir</button>
<dialog class="t-modal" id="m" aria-label="Confirmação"><button class="t-btn" data-t-close>Fechar</button></dialog>
<!-- painel lateral: troque t-modal por t-drawer -->
<details class="t-dropdown"><summary class="t-btn">Ações</summary><div class="t-menu"><button>Duplicar</button></div></details>
```

### Avisos, dica e carregamento
```js
Tuisti.toast('Alterações salvas', { type: 'ok', duration: 4000 }); // ok, warn, danger, info
```
```html
<button class="t-btn t-tooltip" data-tip="Gera CSV">Exportar</button>
<span class="t-spinner" role="status" aria-label="Carregando"></span>
<div class="t-skeleton"></div>
<progress class="t-progress" value="60" max="100" aria-label="Progresso"></progress>
```

### Outros
`.t-accordion` (em `<details>`), `.t-avatar`, `.t-empty`, `.t-divider`, `.t-kbd`, `.t-code`, `.t-sr`.

## 6. Em React
Importe os CSS uma vez, o script com `import './js/tuisti.js'` (só no navegador) e use `className`. Se o React controlar abas ou modais, não use os atributos `data-t-*` nem `role="tab"` com este script, para não haver dois donos do mesmo estado; nesse caso, controle pelo próprio React.

## 7. Acessibilidade
- Dê rótulo a todo campo e nome a todo diálogo.
- Não transmita estado só por cor: escreva o texto no selo ou alerta.
- A dica (`data-tip`) é complemento: não coloque nela informação essencial.
- Avisos somem sozinhos: erros importantes vão em `.t-alert`.

## 8. Contribuindo
Prefixo `t-`, variantes com `--`, só tokens para cor. Teste claro, escuro, teclado e tela estreita.

## 9. Páginas de demonstração
Comece por `demo.html`; o menu leva às demais. Copie o HTML de qualquer componente direto delas.
Os componentes abaixo exigem também `css/extra.css` (depois de `components.css`) e `js/extra.js` (depois de `tuisti.js`, com `defer`).

## 10. Formulários avançados

| Componente | Classe ou atributo |
|---|---|
| Prefixo e sufixo | `.t-affix` |
| Mostrar senha e força | `data-t-reveal="id"`, `data-t-strength="id"` + `.t-strength` |
| Número com botões | `data-t-num="1"` / `"-1"` dentro de `.t-affix` |
| Controle segmentado, cartões de opção | `.t-segmented`, `.t-choice` |
| Etiquetas | `data-t-chips="id"` + `.t-chips` |
| Contador e valor do intervalo | `data-t-count="id"`, `data-t-output="id"` |
| Arquivo (arrastar e soltar) | `.t-drop` com `input` e `output` |
| Código, cores, avaliação | `.t-otp`, `.t-swatches`, `.t-rating` |
| Validação | `<form data-t-validate novalidate>`; erro ligado por `aria-describedby` |
| Etapas | `data-wizard`, `data-pane`, `data-t-wizard="1"` |

A validação é só de interface: confira tudo novamente no servidor.

## 11. Dados

```html
<input class="t-input" type="search" data-t-filter="lista" aria-label="Buscar">
<table class="t-table" id="lista" data-t-page="10">
  <thead><tr><th><button class="t-sort">Nome</button></th></tr></thead>
  <tbody><tr><td>Ana</td></tr></tbody>
</table>
<span data-t-info="lista"></span>
<button class="t-btn" data-t-step-page="1" data-t-target="lista">Próxima</button>
```
Use `data-value` na célula para ordenar por um valor diferente do texto (datas, moeda). Um checkbox no `thead` seleciona as linhas visíveis; `data-t-selected="lista"` mostra o total.

Outros: `.t-delta`, `.t-spark`, `.t-bars` (`--v` de 0 a 100), `.t-donut` (`--v`), `.t-meter`, `.t-list`, `.t-dl`, `.t-timeline`, `.t-tree`, `.t-calendar`, `.t-kanban` (sem arrastar).

## 12. Navegação, retorno e blocos
Exigem `css/blocks.css` (depois de `extra.css`) e `js/blocks.js` (depois de `tuisti.js`, com `defer`). Exemplos prontos em `navegacao.html`, `feedback.html` e `blocos.html`.

| Grupo | Classes |
|---|---|
| Navegação | `.t-toolbar`, `.t-vtabs`, `.t-vsteps`, `.t-bottomnav`, `.t-footer`, `.t-command` |
| Retorno | `.t-banner`, `.t-popover`, `.t-sheet`, `.t-ring` (`--v`), `.t-status`, `.t-loading` |
| Dados visuais | `.t-stacked`, `.t-heatmap`, `.t-avatars` |
| Blocos | `.t-hero`, `.t-price`, `.t-profile`, `.t-chat`, `.t-bubble`, `.t-comment`, `.t-carousel`, `.t-media` |

Atributos: `data-t-copy="id"` copia o texto, `data-t-dismiss` remove o banner ou alerta, `data-t-command` filtra a paleta (abre com Ctrl+K ou Cmd+K). O popover usa o atributo nativo `popovertarget`.

---
CS Tech · [cstechportifolio.vercel.app](https://cstechportifolio.vercel.app/)
