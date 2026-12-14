# UI — densidade e tipografia

## Global

- **`src/styles.scss`**: `html { font-size: 90%; }` — escala ~**90%** em toda a app (o que usa `rem` acompanha).
- **`body`**: `font-family: Inter, Segoe UI, system-ui…` — **Inter** como fonte principal (carregada em `index.html`).

## Página de login

- **`login.component.scss`**: refinamentos locais (títulos, inputs, logos); **não** duplica escala/fonte global.

## Nota

A interface do Facebook usa a família **Optimistic** (própria). **Inter** é uma opção comum para UIs web.
