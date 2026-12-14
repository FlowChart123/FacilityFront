### ArchitectUI - Angular 12 Bootstrap 5 & Material Design Admin Dashboard Theme

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 12.1.3.

### Download de arquivos (filesApi)

O front-end usa a URL configurada em **`environment.filesApi`** para baixar arquivos do sistema (XML, PDF, etc.). Essa base é usada em qualquer fluxo de download de arquivo.

- **Configuração:** `environment.filesApi` (ex.: `http://files.viamex.com.br`)
- **Endpoint de download:** `GET {filesApi}/api/files/get-file/{id}?ano={ano}&download=true`
- **Autenticação:** a requisição deve enviar o **token Bearer** (cabeçalho `Authorization: Bearer <token>`).

Exemplo de URL: `http://files.viamex.com.br/api/files/get-file/DD6528E7-30D0-4510-862F-000B7128763D?ano=2026&download=true`

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via [Protractor](http://www.protractortest.org/).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).
