# Estudo Profundo do Projeto FacilityIO - Front-End

## 📋 Sumário Executivo

O **FacilityIO Front-End** é uma aplicação web Angular 12 desenvolvida para gestão logística e transporte, baseada no template ArchitectUI. O sistema oferece funcionalidades completas para gerenciamento de operações logísticas, incluindo roteirização, faturamento, gestão de documentos fiscais (CTe, NFe, NFSe), controle de pedidos, romaneios, veículos, motoristas e transportadores.

---

## 🏗️ 1. Arquitetura e Tecnologias

### 1.1 Stack Tecnológica Principal

- **Framework**: Angular 12.1.3
- **Linguagem**: TypeScript 4.3.5
- **Estilização**: 
  - Bootstrap 5.0.2
  - Angular Material 12.1.3
  - SASS/SCSS
  - PrimeNG 12.0.1
- **Template Base**: ArchitectUI Angular 12 Bootstrap 5 & Material Design

### 1.2 Gerenciamento de Estado

- **Redux**: `@angular-redux/store` v9.0.0
- **NGXS**: `@ngxs/store` v3.7.1 (parcial)
- **RxJS**: v6.6.3

### 1.3 Autenticação e Segurança

- **JWT**: `@auth0/angular-jwt` v5.1.2
- **Guard**: `AuthGuard` customizado com verificação de sistema
- **Interceptors**: HTTP Interceptor para adicionar tokens e headers

### 1.4 Bibliotecas Principais

#### UI Components
- `@ng-bootstrap/ng-bootstrap` - Componentes Bootstrap para Angular
- `@fortawesome/angular-fontawesome` - Ícones FontAwesome
- `primeng` - Biblioteca de componentes UI
- `ngx-toastr` - Notificações toast
- `sweetalert2` - Alertas e confirmações
- `ngx-loading` - Indicadores de carregamento

#### Formulários e Validação
- `@angular/forms` (ReactiveFormsModule, FormsModule)
- `ng-bootstrap-form-validation` - Validação de formulários
- `angular-input-masks` - Máscaras de input
- `ngx-mask` - Máscaras avançadas

#### Charts e Gráficos
- `ng2-charts` (Chart.js) - Gráficos
- `apexcharts` - Gráficos avançados
- `ng-apexcharts` - Wrapper Angular para ApexCharts
- `angular-gauge` - Gauge charts

#### Mapas e Localização
- `@agm/core` - Google Maps Angular
- `@angular/google-maps` - Google Maps oficial

#### Outros
- `angular-calendar` - Calendário
- `ngx-perfect-scrollbar` - Scroll customizado
- `lodash-es` - Utilitários JavaScript
- `luxon` / `date-fns` - Manipulação de datas

---

## 📁 2. Estrutura de Pastas

```
src/app/
├── Business/                    # Camada de negócio
│   ├── DataServices/           # Serviços de dados (comunicação com API)
│   ├── Services/              # Serviços base e utilitários
│   ├── Models/                 # Modelos de dados (interfaces TypeScript)
│   ├── Interfaces/             # Interfaces de contratos
│   ├── Guards/                 # Route guards
│   ├── Interceptor/            # HTTP interceptors
│   ├── Helpers/                # Funções auxiliares
│   ├── Validators/             # Validadores customizados
│   ├── Enums/                  # Enumerações
│   └── Shared/                 # Módulos compartilhados
│
├── Components/                 # Componentes reutilizáveis
│   ├── base-form/
│   ├── base-page/
│   ├── confirm-delete-modal/
│   ├── datagrid/
│   ├── form-base/
│   └── left-toolbox-form/
│
├── Pages/                      # Módulos de páginas (lazy loading)
│   ├── dashboard/
│   ├── cliente/
│   ├── produto/
│   ├── pedido/
│   ├── roteirizacao/
│   ├── romaneio/
│   ├── ordem-servico/
│   ├── faturamento/
│   ├── dt/
│   ├── ctes/
│   ├── NFe/
│   ├── NFSe/
│   └── ... (múltiplos módulos)
│
├── Layout/                     # Componentes de layout
│   ├── base-layout/
│   ├── apps-layout/
│   ├── pages-layout/
│   └── Components/
│       ├── header/
│       ├── sidebar/
│       └── footer/
│
├── DemoPages/                  # Páginas de demonstração do template
│   ├── Applications/
│   ├── Components/
│   ├── Dashboards/
│   ├── Elements/
│   ├── Forms/
│   ├── Material/
│   ├── Tables/
│   ├── UserPages/
│   └── Widgets/
│
└── ThemeOptions/               # Opções de tema e configurações
```

---

## 🔐 3. Sistema de Autenticação

### 3.1 Fluxo de Autenticação

1. **LoginService** (`Business/DataServices/LoginService.ts`)
   - Endpoint: `/api/CreateToken`
   - Armazena token JWT no `localStorage` como `token-arquitect`
   - Armazena dados do usuário:
     - `user_admin`
     - `user_id`
     - `user_email`
     - `api-key-maps`
     - `tipoLogin`

2. **AuthService** (`Business/Services/AuthService.ts`)
   - Verifica se usuário está autenticado
   - Gerencia token JWT
   - Controla dados de sessão no `localStorage`
   - Gerencia seleção de tenant, filial e empresa

3. **AuthGuard** (`Business/Guards/AuthGuard.ts`)
   - Valida autenticação antes de acessar rotas protegidas
   - Verifica sistema logado (`tipoLogin`) vs sistema requerido
   - Redireciona para login se não autenticado

4. **Interceptor** (`Business/Interceptor/Interceptor.ts`)
   - Adiciona automaticamente `Authorization: Bearer {token}` em todas as requisições
   - Adiciona headers customizados:
     - `filialSelecionada`
     - `tenantSelecionada`
     - `sistemaLogado`
     - `empresaSelecionada`

### 3.2 Multi-tenancy

O sistema suporta multi-tenancy com:
- Seleção de Tenant
- Seleção de Filial (vinculada a Empresa)
- Seleção de Empresa
- Diferentes sistemas (`tipoLogin`: '1', '2', etc.)

---

## 🛣️ 4. Sistema de Rotas

### 4.1 Estrutura de Rotas

**Layouts:**
- `BaseLayoutComponent` - Layout principal com sidebar/header
- `PagesLayoutComponent` - Layout para páginas de autenticação

**Roteamento com Lazy Loading:**
Todas as rotas de páginas principais usam lazy loading para otimização:

```typescript
{
  path: "pages/clientes",
  canActivate: [AuthGuard],
  data: { sistema: ['1'] },
  loadChildren: () => import("./Pages/cliente/cliente.module")
    .then((m) => m.ClienteModule),
}
```

### 4.2 Rotas Principais

#### Módulos de Negócio (todos protegidos por AuthGuard)
- `/pages/clientes` - Gestão de clientes
- `/pages/pedidos` - Gestão de pedidos
- `/pages/produtos` - Gestão de produtos
- `/pages/produtos-tnt` - Produtos TNT
- `/pages/roteirizacao` - Roteirização de entregas
- `/pages/romaneio` - Gestão de romaneios
- `/pages/ordem-servico` - Ordens de serviço
- `/pages/faturamento` - Faturamento
- `/pages/dt` - Documentos de Transporte
- `/pages/ctes` - Conhecimentos de Transporte Eletrônico
- `/pages/nfe` - Notas Fiscais Eletrônicas
- `/pages/nfse` - Notas Fiscais de Serviços Eletrônicas
- `/pages/veiculos` - Gestão de veículos
- `/pages/veiculostnt` - Veículos TNT
- `/pages/motoristas` - Gestão de motoristas
- `/pages/transportadores` - Gestão de transportadores
- `/pages/plantas` - Gestão de plantas
- `/pages/filiais` - Gestão de filiais
- `/pages/pessoas` - Gestão de pessoas
- `/pages/empresas` - Gestão de empresas
- `/pages/usuarios` - Gestão de usuários
- `/pages/roles` - Gestão de permissões/roles
- `/pages/tarefas` - Gestão de tarefas
- `/pages/tarefas-tnt` - Tarefas TNT
- `/pages/turno` - Gestão de turnos
- `/pages/tabela-frete` - Tabelas de frete
- `/pages/canais` - Gestão de canais
- `/pages/segmentos` - Gestão de segmentos
- `/pages/produtogrupo` - Grupos de produtos
- `/pages/produtoclassificacao` - Classificações de produtos
- `/pages/codigobarras` - Gestão de códigos de barras
- `/pages/ceps` - Gestão de CEPs
- `/pages/claims` - Gestão de claims
- `/pages/filial-lastmile` - Filiais Last Mile
- `/pages/filial-lastmile-grupo` - Grupos de Filiais Last Mile
- `/pages/importar-xml` - Importação de XML
- `/pages/etiqueta-anymarketing` - Etiquetas AnyMarketing
- `/pages/tenants` - Gestão de tenants
- `/pages/menuitem` - Gestão de itens de menu

#### Autenticação
- `/pages/login` - Login
- `/pages/login-boxed` - Login (boxed)
- `/pages/register` - Registro
- `/pages/forgot-password` - Recuperação de senha

#### Dashboard
- `/dashboards` - Dashboard principal (redirecionamento padrão)

---

## 💼 5. Funcionalidades Principais

### 5.1 Gestão Logística

#### Roteirização (`Pages/roteirizacao/`)
- Planejamento de rotas de entrega
- Visualização em mapas (Google Maps)
- Otimização de trajetos
- Gestão de paradas e detalhes de rota
- **82 arquivos** - módulo mais complexo do sistema

#### Romaneio (`Pages/romaneio/`)
- Criação e gestão de romaneios
- Vinculação de documentos
- Controle de carga

#### Ordem de Serviço (`Pages/ordem-servico/`)
- Criação e acompanhamento de ordens de serviço
- Gestão de status

### 5.2 Gestão de Documentos Fiscais

#### CTe - Conhecimento de Transporte Eletrônico (`Pages/ctes/`)
- Emissão de CTes
- Gestão de documentos de transporte
- Importação de XML

#### NFe - Nota Fiscal Eletrônica (`Pages/NFe/`)
- Emissão de NFes
- Gestão de documentos fiscais

#### NFSe - Nota Fiscal de Serviços (`Pages/NFSe/`)
- Emissão de NFSe
- Gestão de notas de serviço

#### DT - Documento de Transporte (`Pages/dt/`)
- Gestão de documentos de transporte
- **45 arquivos** - módulo extenso

### 5.3 Gestão de Entidades

#### Pessoas (`Pages/pessoa/`)
- **54 arquivos** - módulo mais completo de gestão
- Suporta: Pessoa Física, Pessoa Jurídica, Pessoa Outro
- Gestão de endereços, contatos
- Relacionamento com transportadores, veículos, produtos

#### Produtos (`Pages/produto/`)
- Cadastro de produtos
- Classificações e grupos
- Embalagens
- Códigos de barras
- Integração com sistema TNT

#### Pedidos (`Pages/pedido/`)
- Criação e gestão de pedidos
- Itens de pedido
- Gestão de CEPs relacionados

#### Veículos (`Pages/veiculo/`)
- Cadastro de veículos
- Tipos de veículos
- Tipos de carroceria
- Tipos de rodado
- Integração com sistema TNT

#### Motoristas (`Pages/motorista/`)
- Gestão de motoristas
- Vínculo com veículos e transportadores

#### Transportadores (`Pages/transportador-tnt/`)
- Cadastro de transportadores
- Contas correntes
- Integração TNT
- **29 arquivos**

### 5.4 Gestão Operacional

#### Faturamento (`Pages/faturamento/`)
- Gestão de faturamento
- Parcelas
- Controle financeiro

#### Tarefas (`Pages/tarefa/`)
- Gestão de tarefas
- Histórico de tarefas
- Integração TNT

#### Tabela de Frete (`Pages/tabela-frete/`)
- Configuração de tabelas de frete
- Cálculos de valores

### 5.5 Gestão Administrativa

#### Usuários (`Pages/usuarios/`)
- Gestão de usuários do sistema
- Usuários de operação (`Pages/usuarios-operacao/`)

#### Roles (`Pages/roles/`)
- Gestão de permissões e papéis

#### Tenant (`Pages/tenant/`)
- Gestão de tenants (multi-tenancy)

#### Empresas (`Pages/empresa/`)
- Cadastro de empresas

#### Filiais (`Pages/filial/`)
- Gestão de filiais
- Last Mile (`Pages/filial-lastmile/`)

#### Plantas (`Pages/planta/`)
- Gestão de plantas e depósitos
- **26 arquivos**

---

## 🔧 6. Serviços e Padrões

### 6.1 BaseService

Todas as classes de serviço estendem `BaseService` que fornece:
- Tratamento centralizado de erros
- Métodos para headers HTTP
- Gerenciamento de autenticação
- Notificações de erro via `NotificationService`

### 6.2 DataServices

Serviços que fazem comunicação direta com a API:
- `LoginService`
- `ClienteService`
- `ProdutoService`
- `PedidoService`
- `RoteirizacaoService`
- `RomaneioService`
- `CtesService`
- `NFeService`
- `NFSeService`
- `OrdemServicoService`
- `FaturamentoService`
- `DashboardService`
- E mais 50+ serviços especializados

### 6.3 NotificationService

Serviço centralizado para:
- Toast notifications (ngx-toastr)
- Alertas SweetAlert2
- Confirmações
- Mensagens de erro/sucesso

### 6.4 SharedModule

Módulo compartilhado com componentes reutilizáveis:
- Formulários de pessoa
- Seletores de endereço
- Modais de busca
- Componentes de listagem
- Formulários de produtos, veículos, etc.

---

## 📦 7. Modelos de Dados

### 7.1 Principais Entidades

O sistema possui **67 modelos TypeScript** definidos:

**Entidades Principais:**
- `Pessoa` - Pessoa física/jurídica com suporte completo
- `Produto` - Produtos com classificações e embalagens
- `Pedido` - Pedidos com itens
- `Documento` - Documentos diversos
- `Transportador` - Transportadores com contas correntes
- `Veiculo` - Veículos com tipos e características
- `Motorista` - Motoristas
- `Romaneio` - Romaneios com documentos e carga
- `DT` - Documentos de transporte
- `CTe` - Conhecimentos de transporte eletrônico
- `Filial` - Filiais e plantas
- `Empresa` - Empresas
- `Tenant` - Tenants para multi-tenancy
- `Usuario` - Usuários
- `Role` - Permissões e papéis
- `Tarefa` - Tarefas e histórico

**Entidades Auxiliares:**
- Endereços, CEPs, Municípios, Estados
- Tabelas de frete
- Segmentos, Canais, Categorias
- Tipos de documentos, veículos, etc.

---

## ⚙️ 8. Configurações e Ambientes

### 8.1 Environments

**Development** (`environment.ts`):
```typescript
{
  production: false,
  endPoint: 'https://localhost:7068/api',
  domain: 'https://localhost:7068/'
}
```

**Production** (`environment.prod.ts`):
```typescript
{
  production: true,
  endPoint: "http://dev.facility-app.com.br/facility-app-back-end/api",
  domain: "http://dev.facility-app.com.br"
}
```

### 8.2 Build Configurations

- **Development**: `npm run start` - com source maps
- **Production**: `npm run build-prod` - otimizado
- **Develop**: `npm run build-develop` - ambiente intermediário

### 8.3 Bundle Size

Budget configurado:
- Initial: máximo 15MB (warning em 13MB)
- Component Style: máximo 6KB por componente

---

## 🎨 9. UI e UX

### 9.1 Template Base

Baseado no template **ArchitectUI** com:
- Layout responsivo
- Sidebar colapsável
- Header com busca e menu de usuário
- Footer
- Opções de tema (ThemeOptions)

### 9.2 Componentes de Formulário

- Formulários reativos (ReactiveFormsModule)
- Validação com `ng-bootstrap-form-validation`
- Máscaras de input (`ngx-mask`, `angular-input-masks`)
- Componentes PrimeNG
- Componentes Angular Material

### 9.3 Componentes Reutilizáveis

- `BasePageComponent` - Componente base para páginas
- `BaseFormComponent` - Componente base para formulários
- `DataGridComponent` - Grid de dados
- `ConfirmDeleteModalComponent` - Modal de confirmação
- `LeftToolboxFormComponent` - Toolbox lateral

---

## 🧪 10. Testes

- **Framework**: Karma + Jasmine
- **E2E**: Protractor
- Configuração presente mas não detalhada no estudo

---

## 📊 11. Estatísticas do Projeto

### Arquivos Principais
- **Total**: ~1.358 arquivos TypeScript
- **Components HTML**: ~352 arquivos
- **Styles**: ~96 arquivos SASS/SCSS
- **Models**: 67 interfaces TypeScript
- **DataServices**: 60+ serviços
- **Pages**: 30+ módulos de páginas

### Módulos Mais Complexos
1. **Roteirização**: 82 arquivos
2. **Pessoa**: 54 arquivos
3. **DT**: 45 arquivos
4. **Planta**: 26 arquivos
5. **Transportador TNT**: 29 arquivos

---

## 🔍 12. Padrões de Desenvolvimento

### 12.1 Lazy Loading

Todos os módulos de páginas usam lazy loading:
```typescript
loadChildren: () => import("./Pages/cliente/cliente.module")
  .then((m) => m.ClienteModule)
```

### 12.2 Guard de Rotas

Rotas protegidas usam `AuthGuard` com verificação de:
- Token JWT válido
- Sistema autorizado (`tipoLogin` vs `data.sistema`)

### 12.3 Interceptor HTTP

Todos os requests HTTP passam por `LoaderInterceptor` que:
- Adiciona token de autenticação
- Adiciona headers de contexto (tenant, filial, empresa, sistema)
- Gerencia estado de loading
- Trata erros 401 (não autorizado)

### 12.4 Tratamento de Erros

Centralizado em `BaseService.handleError()`:
- Detecta erros 401 e redireciona para login
- Exibe notificações de erro
- Callbacks opcionais para tratamento customizado

---

## ⚠️ 13. Pontos de Atenção e Melhorias

### 13.1 Segurança

1. **Token no localStorage**: Token JWT armazenado em `localStorage` (vulnerável a XSS)
   - **Recomendação**: Considerar `sessionStorage` ou httpOnly cookies

2. **Validação de Token**: `AuthService.UsuarioEstaAutenticado()` apenas verifica existência, não expiração
   - **Recomendação**: Validar expiração do token usando `JwtHelperService`

3. **Headers Customizados**: Headers de contexto enviados em cada request
   - **Atenção**: Verificar se backend valida esses headers adequadamente

### 13.2 Código

1. **Nomes Inconsistentes**: 
   - Alguns arquivos com typos (`CoigoBarraService.ts` vs `CodigoBarraService.ts`)
   - `dcumento.ts` deveria ser `documento.ts`

2. **Redux/NGXS**: Sistema usa Redux mas também tem NGXS instalado
   - **Recomendação**: Padronizar em uma única solução de estado

3. **Comentários em Inglês/Português**: Mistura de idiomas no código
   - **Recomendação**: Padronizar em português (BR)

### 13.3 Performance

1. **Bundle Size**: Budget de 15MB é muito alto
   - **Recomendação**: Analisar e otimizar bundle size
   - Lazy loading já implementado (ótimo!)

2. **Dependências Duplicadas**: 
   - Múltiplas bibliotecas de charts (Chart.js, ApexCharts)
   - **Recomendação**: Padronizar em uma solução

### 13.4 Manutenibilidade

1. **Módulo Roteirização**: Muito grande (82 arquivos)
   - **Recomendação**: Considerar subdividir em módulos menores

2. **SharedModule**: Muitos componentes (pode causar bundle grande)
   - **Recomendação**: Criar módulos compartilhados mais específicos

---

## 📈 14. Observações Finais

### Pontos Fortes

✅ Lazy loading implementado corretamente
✅ Separação clara de responsabilidades (Business/Pages/Components)
✅ Sistema de autenticação robusto com guards
✅ Multi-tenancy implementado
✅ UI baseada em template profissional
✅ Suporte a múltiplos tipos de documentos fiscais
✅ Integração com Google Maps para roteirização
✅ Sistema de notificações centralizado

### Áreas de Oportunidade

🔸 Otimização de bundle size
🔸 Melhoria na segurança de tokens
🔸 Padronização de nomenclatura
🔸 Refatoração de módulos muito grandes
🔸 Melhor tratamento de erros com logs estruturados
🔸 Testes automatizados mais abrangentes

---

## 📝 15. Conclusão

O **FacilityIO Front-End** é uma aplicação Angular robusta e completa para gestão logística. O sistema demonstra uma arquitetura bem estruturada com separação de responsabilidades, lazy loading, e funcionalidades abrangentes para gestão de operações logísticas complexas.

A base do template ArchitectUI fornece uma UI moderna e responsiva, enquanto a camada de negócio customizada implementa as regras específicas do domínio logístico.

**Principais Destaques:**
- Sistema multi-tenant funcional
- Integração com múltiplos tipos de documentos fiscais
- Roteirização com mapas
- Gestão completa de entidades logísticas
- Sistema de autenticação com guards

**Recomendações Prioritárias:**
1. Melhorar segurança de tokens (sessionStorage ou cookies httpOnly)
2. Validar expiração de tokens adequadamente
3. Corrigir nomenclaturas inconsistentes
4. Otimizar bundle size
5. Expandir cobertura de testes

---

**Data do Estudo**: Dezembro 2024  
**Versão do Projeto**: 4.0.0  
**Framework Base**: Angular 12.1.3

