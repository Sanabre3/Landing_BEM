# 🎌 NIOH 2 — Landing Page de Evento (Especial de Aniversário)

Landing page **responsiva** no formato de evento, criada como exercício do módulo de
responsividade. O tema é um **especial de aniversário (30/10)** com desconto no jogo
**NIOH 2**, incluindo um **contador regressivo** até a expiração do cupom.

O projeto reaproveita a arquitetura da landing base (VM Cursos): **SCSS em partials +
metodologia BEM**, **contador em JavaScript puro** e animações de scroll com **AOS**.

---

## 📸 Prévia

| Desktop | Mobile |
|--------|--------|
| Hero com contador, cupom e CTA · grid de diferenciais · edições · chamada final | Layout em coluna única, edições empilhadas e tudo centralizado |

> As imagens (`src/images/nioh2/`) combinam **artes/screenshots oficiais do NIOH 2**
> (logo, cenário de cerejeiras, chefe Yokai e key art da Complete Edition) com
> **ícones SVG autorais** nos diferenciais e no rodapé. Tudo local — funciona offline.

---

## 🗂️ Estrutura

```
src/
├── nioh2.html                  # a landing page do evento
├── scripts/
│   └── nioh2.js                # contador regressivo + copiar cupom
├── styles/
│   ├── nioh2.css               # CSS COMPILADO (é o que o HTML carrega)
│   └── nioh2/                  # fonte SCSS (partials)
│       ├── main.scss           # ponto de entrada (@use dos parciais)
│       ├── _variables.scss     # paleta e breakpoints
│       ├── _hero.scss          # cabeçalho/evento (logo, contador, cupom)
│       ├── _features.scss      # diferenciais do jogo
│       ├── _editions.scss      # blocos de edições/ofertas
│       ├── _offer.scss         # chamada final + botões
│       └── _footer.scss        # rodapé
└── images/
    └── nioh2/                  # imagens da página
        ├── hero.jpg            # fundo do hero (cerejeiras / torii)
        ├── logo-official.jpg   # logo oficial (topo + capa da Ed. Padrão)
        ├── edition-deluxe.jpg  # chefe Yokai (capa da Deluxe)
        ├── edition-complete.jpg# key art (capa da Complete Edition)
        └── icon-*.svg          # ícones SVG (diferenciais e rodapé)
```

---

## 🚀 Como executar

Basta abrir **`src/nioh2.html`** no navegador (ou usar a extensão *Live Server* do VS Code).
O HTML já carrega o CSS **compilado** em `src/styles/nioh2.css`.

### Recompilar o SCSS (só se você editar os estilos)

O CSS é gerado a partir do SCSS. Após alterar qualquer parcial em `src/styles/nioh2/`,
recompile com o [Dart Sass](https://sass-lang.com/):

```bash
# gera uma vez
npx sass src/styles/nioh2/main.scss src/styles/nioh2.css --style=expanded --no-source-map

# ou fica observando alterações (modo watch)
npx sass --watch src/styles/nioh2/main.scss:src/styles/nioh2.css
```

> No VS Code, a extensão **Live Sass Compiler** faz o mesmo automaticamente ao salvar.

---

## ⏱️ Trocando a data do evento

A data-tema (aniversário / expiração do cupom) fica em **uma única linha** no topo de
[`src/scripts/nioh2.js`](src/scripts/nioh2.js):

```js
// mês em inglês (Jan, Feb, ... , Oct, ...)
const expiracaoDoCupom = new Date("Oct 30, 2026 23:59:59");
```

Basta editar essa data. Quando o contador chega a zero, ele exibe automaticamente a
mensagem de oferta encerrada.

---

## 📱 Responsividade

Abordagem **mobile-friendly** com dois breakpoints, definidos em `_variables.scss`:

- `640px` — celular: hero e edições viram **coluna única**, grid de diferenciais em 1
  coluna, botões ocupam 100% da largura e as unidades do contador se distribuem por igual.
- `1024px` — tablet: o `.container` reduz a largura máxima para manter as margens.

Técnicas usadas: **Flexbox** (hero, edições, rodapé), **CSS Grid** (diferenciais),
unidades relativas, imagens fluidas e `overflow-x: hidden` para evitar rolagem lateral.

---

## ✨ Funcionalidades

- ⏳ **Contador regressivo** ao vivo (dias/horas/min/seg), com dois dígitos e estado de
  "oferta encerrada".
- 🏷️ **Cupom clicável** (`ANIVER30`) que copia o código para a área de transferência.
- 🎬 **Animações AOS** de entrada nas seções ao rolar a página.
- 🎨 **Tema samurai/Yokai** (carmesim + dourado) coerente do topo ao rodapé.

---

## 🧰 Tecnologias

HTML5 · SCSS (Dart Sass) · JavaScript (ES6) · [AOS](https://github.com/michalsnik/aos) · SVG

---

> ⚠️ **Aviso:** exercício acadêmico, sem fins comerciais. *NIOH™ 2* é marca da
> **Koei Tecmo / Team Ninja**; esta página não é oficial.
