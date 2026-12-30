# Tuisti UI

Design system da CStech em CSS e JavaScript puro. Sem build e sem dependências: funciona em HTML, PHP, React, Vue e afins.

> **Identidade provisória.** As cores e a fonte são uma proposta. Para aplicar a marca oficial, edite `css/tokens.css`.

## 1. Instalação

Copie `css/` e `js/` para o projeto. A ordem dos arquivos importa.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600;700;800&display=swap">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<script src="js/tuisti.js" defer></script>
```

Abra `demo.html` no navegador para ver o sistema em uso.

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
`demo.html` (visão geral), `formularios.html` e `dados.html`. Copie o HTML de qualquer componente direto delas.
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
