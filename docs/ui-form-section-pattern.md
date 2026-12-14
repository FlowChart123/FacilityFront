# Padrão global — secções e legendas de campo

Definido em `src/assets/base.scss` (carregado via `styles.scss` → `assets/base`).

## Título de secção

Use **`h6`** com uma das classes:

| Classe | Efeito |
|--------|--------|
| **`subheading`** | Negrito + linha pontilhada inferior + margem |
| **`subheading-no-line`** | Negrito + margem, sem linha |

Exemplo:

```html
<h6 class="subheading">Dados básicos</h6>
```

## Legenda de campo (discreta)

Use **`label.form-field-label`** em campos sob um título de secção:

```html
<label class="form-field-label" for="campo">Tipo de CTe</label>
<select id="campo" class="form-select" ...></select>
```

Equivalente visual ao que antes se fazia com `form-label small text-secondary mb-1`, centralizado numa só classe.

## Checkboxes / toggles

Manter **`form-check-label`** do Bootstrap; não é obrigatório `form-field-label` no mesmo elemento.

## Tabelas / grids (global)

Em `src/styles.scss`, todas as `.table` (Bootstrap) usam **Inter**, `color: inherit`, `font-size: 0.875rem`, `font-variant-numeric: tabular-nums` e cabeçalhos/células com `font-weight: 400`.

## Referência no código

- Formulário CT-e: `ctes-form.component.html` (vários `h6.subheading` + `form-field-label`).
- Login: labels de email/senha com `form-field-label`.
