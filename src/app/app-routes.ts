import { Routes } from '@angular/router';
import { BaseLayoutComponent } from './Layout/base-layout/base-layout.component';
import { AuthGuard } from './Business/Guards/AuthGuard';
import { PagesLayoutComponent } from './Layout/pages-layout/pages-layout.component';
import { LoginBoxedComponent } from './DemoPages/UserPages/login-boxed/login-boxed.component';
import { RegisterComponent } from './DemoPages/UserPages/register/register.component';
import { RegisterBoxedComponent } from './DemoPages/UserPages/register-boxed/register-boxed.component';
import { ForgotPasswordComponent } from './DemoPages/UserPages/forgot-password/forgot-password.component';
import { ForgotPasswordBoxedComponent } from './DemoPages/UserPages/forgot-password-boxed/forgot-password-boxed.component';
import { LoginComponent } from './Pages/login/login.component';
import { KpiCtesEmitidosPageComponent } from './Pages/kpi-ctes-emitidos/kpi-ctes-emitidos-page.component';
import { KpiCtesEmitidosAjudaComponent } from './Pages/kpi-ctes-emitidos/kpi-ctes-emitidos-ajuda.component';
import { inject } from '@angular/core';


// const onLeavePage = (sistema) => {
//   console.log('Evento: O usuário saiu da tela! ',sistema);
//   return true; // Se retornar false, o usuário fica "preso" na tela
// };

export const appRoutes: Routes = [
  {
    path: "",
    component: BaseLayoutComponent,
    children: [
      {
        path: "apps",
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./DemoPages/Applications/Applications.module").then(
            (m) => m.ApplicationModule
          ),
      },
      {
        path: "components",
        loadChildren: () =>
          import("./DemoPages/Components/Components.module").then(
            (m) => m.ComponentsDrawerModule
          ),
      },
      {
        path: "dashboards",
        loadChildren: () =>
          import("./Pages/dashboard/dashboard001/dashboard001.module").then(
            (m) => m.Dasboard001Module
          ),
      },
      {
        path: "elements",
        loadChildren: () =>
          import("./DemoPages/Elements/Elements.module").then(
            (m) => m.ElementsModule
          ),
      },
      {
        path: "form-elements",
        loadChildren: () =>
          import("./DemoPages/Forms/Elements/form-elements.module").then(
            (m) => m.FormElementModule
          ),
      },
      {
        path: "form-widgets",
        loadChildren: () =>
          import("./DemoPages/Forms/Widgets/forms-widgets.module").then(
            (m) => m.FormWidgetsModule
          ),
      },
      {
        path: "button-indicators",
        loadChildren: () =>
          import(
            "./DemoPages/Material/ButtonsIndicators/buttonsIndicators.module"
          ).then((m) => m.MateriaButoonIndicatorslModule),
      },
      {
        path: "layout",
        loadChildren: () =>
          import("./DemoPages/Material/Layout/layout.module").then(
            (m) => m.MaterialLayoutModule
          ),
      },
      {
        path: "form-controls",
        loadChildren: () =>
          import("./DemoPages/Material/FormControls/formcontrols.module").then(
            (m) => m.MaterialFormControlModule
          ),
      },
      {
        path: "material",
        loadChildren: () =>
          import("./DemoPages/Material/Material.module").then(
            (m) => m.MaterialModule
          ),
      },
      {
        path: "widgets",
        loadChildren: () =>
          import("./DemoPages/Widgets/Widgets.module").then(
            (m) => m.WidgetsModule
          ),
      },
      {
        path: "tables/bootstrap",
        loadChildren: () =>
          import("./DemoPages/Tables/tables-main/tables-main.module").then(
            (m) => m.TablesMainModule
          ),
      },

      //INICIO DO ROTEAMENTO 
      {
        path: "",
        redirectTo: "dashboards",
        pathMatch: "full",
      },

      {
        path: "pages/produtogrupo",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/produto-grupo/produto-grupo.module").then(
            (m) => m.ProdutoGrupoModule
          ),
      },
      {
        path: "pages/filial-lastmile",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/filial-lastmile/filial-lastmile.module").then(
            (m) => m.FilialLasmileModule
          ),
      },
      {
        path: "pages/filial-lastmile-grupo",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import(
            "./Pages/filial-lastmile-grupo/filial-lastmile-grupo.module"
          ).then((m) => m.FilialLasmileGrupoModule),
      },
      {
        path: "pages/clientes",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/cliente/cliente.module").then((m) => m.ClienteModule),
      },
      {
        path: "pages/tenants",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/tenant/tenant.module").then((m) => m.TenantModule),
      },


      {
        path: "pages/filiais",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/filial/filial.module").then((m) => m.FilialModule),
      },

      {
        path: "pages/codigobarras",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/codigobarra/codigobarra.module").then(
            (m) => m.CodigoBarraModule
          ),
      },

      {
        path: "pages/ceps",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/cep/cep.module").then((m) => m.CepModule),
      },

      {
        path: "pages/motoristas",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/motorista/motorista.module").then(
            (m) => m.MotoristaModule
          ),
      },

      {
        path: "pages/menuitem",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/menuitem/menuitem.module").then(
            (m) => m.Menuitem2Module
          ),
      },


      {
        path: "pages/pedidos",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/pedido/pedido.module").then((m) => m.PedidoModule),
      },
      {
        path: "pages/produtos-tnt",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/produto-tnt/produto-tnt.module").then((m) => m.ProdutoTntModule),
      },
      {
        path: "pages/tarefas",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/tarefa/tarefa.module").then(
            (m) => m.TarefaModule
          ),
      },
      {
        path: "pages/tarefas-tnt",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/tarefa-tnt/tarefa-tnt.module").then(
            (m) => m.TarefaTntModule
          ),
      },
      {
        path: "pages/usuarios",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/usuarios/usuarios.module").then(
            (m) => m.UsuariosModule
          ),
      },
      {
        path: "pages/usuarios-operacao",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/usuarios-operacao/usuarios-operacao.module").then(
            (m) => m.UsuariosOperacaoModule
          ),
      },

      {
        path: "pages/transportadores",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/transportador-tnt/transportador.module").then(
            (m) => m.TransportadorModule
          ),
      },
      {
        path: "pages/claims",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/claims/claims.module").then((m) => m.ClaimsModule),
      },
      {
        path: "pages/veiculos",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/veiculo/veiculo.module").then((m) => m.VeiculoModule),
      },
      {
        path: "pages/veiculostnt",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/veiculo-tnt/veiculo-tnt.module").then(
            (m) => m.VeiculoTntModule
          ),
      },

      {
        path: "pages/ctes",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/ctes/ctes.module").then((m) => m.CtesModule),
      },
      {
        path: "pages/importar-xml",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/importar-xml/importar-xml.module").then(
            (m) => m.ImportarXMLModule
          ),
      },
      {
        path: "pages/teste-envio-arquivos",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/teste-envio-arquivos/teste-envio-arquivos.module").then(
            (m) => m.TesteEnvioArquivosModule
          ),
      },
      {
        path: "pages/etiqueta-anymarketing",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/eitiqueta-anymarketing/etiqueta-anymarketing.module").then((m) => m.EtiquetaAnyMarketingModule),
      },
      {
        path: "pages/pessoas",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/pessoa/pessoa.module").then((m) => m.PessoaModule),
      },

      {
        path: "pages/empresas",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/empresa/empresa.module").then((m) => m.EmpresaModule),
      },
      {
        path: "pages/produtoclassificacao",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import(
            "./Pages/produto-classificacao/produto-classificacao.module"
          ).then((m) => m.ProdutoClassificacaoModule),
      },
      {
        path: "pages/segmentos",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/segmento/segmento.module").then(
            (m) => m.SegmentoModule
          ),
      },

      {
        path: "pages/canais",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/canal/canal.module").then((m) => m.CanalModule),
      },
      {
        path: "pages/regioes-base",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/regiao-base/regiao-base.module").then((m) => m.RegiaoBaseModule),
      },
      {
        path: "pages/tabela-frete",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/tabela-frete/tabela-frete.module").then(
            (m) => m.TabelaFreteModule
          ),
      },

      {
        path: "pages/plantas",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/planta/planta.module").then((m) => m.PlantaModule),
      },

      {
        path: "pages/produtos",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/produto/produto.module").then((m) => m.ProdutoModule),
      },


      {
        path: "pages/roles",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/roles/roles.module").then((m) => m.RolesModule),
      },
      {
        path: "pages/rotas",
        canActivate: [AuthGuard],
        data: { sistema: ['2'] },
        loadChildren: () =>
          import("./Pages/rotas/rotas.module").then(
            (m) => m.RotasModule
          ),
      },
      // {
      //   path: "pages/claims",
      //   canActivate: [AuthGuard],
      //   data: { sistema: ['1'] },
      //   loadChildren: () =>
      //     import("./Pages/claims/claims.module").then((m) => m.ClaimsModule),
      // },
      {
        path: "pages/turno",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/turno-tnt/turno-tnt.module").then((m) => m.TurnoTntModule),
      },
      {
        path: "pages/matriz-pendencias",
        canActivate: [AuthGuard],
        data: { sistema: ['2', '3'] },
        loadChildren: () =>
          import("./Pages/matrix-pendencia-page/matriz-pendencias.module").then(
            (m) => m.MatrizPendenciasModule
          ),
      },

      {
        path: "pages/roteirizacao",
        data: { sistema: ['1'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/roteirizacao/roteirizacao.module").then(
            (m) => m.RoteirizacaoModule
          ),
      },
      {
        path: "pages/romaneio-carga",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/romaneio-carga/romaneio-carga.module").then(
            (m) => m.RomaneioCargaModule
          ),
      },
      {
        path: "pages/regiao-entrega",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/regiao-entrega/regiao-entrega.module").then(
            (m) => m.RegiaoEntregaModule
          ),
      },
      {
        path: "pages/romaneio",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/romaneio/romaneio.module").then(
            (m) => m.RomaneioModule
          ),
      },
      {
        path: "pages/ordem-servico",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/ordem-servico/ordem-servico.module").then((m) => m.OrdemServicoModule),
      },
      {
        path: "pages/nfe",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/NFe/nfe.module").then((m) => m.NFeModule),
      },
      {
        path: "pages/nfse",
        canActivate: [AuthGuard],
        data: { sistema: ['1'] },
        loadChildren: () =>
          import("./Pages/NFSe/nfse.module").then((m) => m.NFSeModule),
      },

      {
        path: "pages/dt",
        data: { sistema: ['1'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/dt/dt.module").then((m) => m.DtModule),
      },
      {
        path: "pages/faturamento",
        data: { sistema: ['1'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/faturamento/faturamento.module").then((m) => m.FaturamentoModule),
      },
      {
        path: "pages/contas-a-pagar",
        data: { sistema: ['1'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/contas-a-pagar/contas-a-pagar.module").then((m) => m.ContasAPagarModule),
      },
      {
        path: "pages/centro-custo",
        data: { sistema: ['1'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/centro-custo/centro-custo.module").then((m) => m.CentroCustoModule),
      },
      {
        path: "pages/conta-contabil",
        data: { sistema: ['1'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/conta-contabil/conta-contabil.module").then((m) => m.ContaContabilModule),
      },








      {
        path: "pages/sla",
        data: { sistema: ['2', '3'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/sla/sla.module").then((m) => m.SlaModule),
      },
      {
        path: "pages/sla-cliente-mes",
        data: { sistema: ['2', '3'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/sla-cliente-mes/sla-cliente-mes.module").then((m) => m.SlaClienteMesModule),
      },
      {
        path: "pages/sla-filial-mes",
        data: { sistema: ['2', '3'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/sla-filial-mes/sla-filial-mes.module").then((m) => m.SlaFilialMesModule),
      },
      {
        path: "pages/sla-filial2-mes",
        data: { sistema: ['2', '3'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("./Pages/sla-filial-2-mes/sla-filial-2-mes.module").then((m) => m.SlaFilial2MesModule),
      },
      {
        path: "pages/kpi-ctes-emitidos",
        data: { sistema: ['1', '2', '3'] },
        canActivate: [AuthGuard],
        children: [
          { path: '', component: KpiCtesEmitidosPageComponent },
          { path: 'ajuda', component: KpiCtesEmitidosAjudaComponent },
        ],
      },
      {
        path: "pages/nota-fiscal",
        data: { sistema: ['1','2'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import(
            "./Pages/nota-fiscal/nota-fiscal.module"
          ).then((m) => m.NotaFiscalModule),
      },
        {
        path: "pages/tenant-cliente",
        data: { sistema: ['1'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import(
            "./Pages/tenant-cliente/tenant-cliente.module"
          ).then((m) => m.TenantClienteModule),
      },
    ],
  },
  {
    path: "",
    component: PagesLayoutComponent,
    children: [
      // User Pages
      {
        path: "pages/login",
        component: LoginComponent,
        data: { extraParameter: "" },
      },
      {
        path: "pages/login-boxed",
        component: LoginBoxedComponent,
        data: { extraParameter: "" },
      },
      {
        path: "pages/register",
        component: RegisterComponent,
        data: { extraParameter: "" },
      },
      {
        path: "pages/register-boxed",
        component: RegisterBoxedComponent,
        data: { extraParameter: "" },
      },
      {
        path: "pages/forgot-password",
        component: ForgotPasswordComponent,
        data: { extraParameter: "" },
      },
      {
        path: "pages/forgot-password-boxed",
        component: ForgotPasswordBoxedComponent,
        data: { extraParameter: "" },
      },
      {
        path: "pages/mapa-direto",
        data: { sistema: ['1', '2'] },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import(
            "./Pages/maps-direto/maps-direto.module"
          ).then((m) => m.MapsDiretoModule),
      },

    ],
  },
  {
    path: "mapa",
    data: { sistema: ['1'] },
    canActivate: [AuthGuard],
    loadChildren: () =>
      import(
        "./Pages/roteirizacao/components/maps/maps-roteirizacao/maps.module"
      ).then((m) => m.MapsModule),
  },
  {
    path: "pix",
    data: { sistema: ['1', '2', '3'] },
    canActivate: [AuthGuard],
    loadChildren: () =>
      import(
        "./Pages/pix/pix.module"
      ).then((m) => m.PixModule),
  },
 {
    path: "pix-landing",
    data: { sistema: ['1', '2', '3'] },
    canActivate: [AuthGuard],
    loadChildren: () =>
      import(
        "./Pages/pix-landing/pix-landing.module"
      ).then((m) => m.PixLandingModule),
  },

  {
    path: "mapa",
    canActivate: [AuthGuard],
    loadChildren: () =>
      import(
        "./Pages/roteirizacao/components/maps/maps-roteirizacao/maps.module"
      ).then((m) => m.MapsModule),
  },


];
