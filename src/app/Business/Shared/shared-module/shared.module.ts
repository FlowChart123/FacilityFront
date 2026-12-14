import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DtHeaderDirective } from 'src/app/Components/datagrid/dt-header.directive';
import { LeftToolboxFormComponent } from 'src/app/Components/left-toolbox-form/left-toolbox-form.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';


import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';


import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { DropdownEmpresaComponent } from 'src/app/Pages/empresa/components/dropdown-empresa/dropdown-empresa.component';
import { DropdownTenantComponent } from 'src/app/Pages/tenant/components/dropdown-tenant/dropdown-tenant.component';
import { DropdownPessoaComponent } from 'src/app/Pages/pessoa/components/dropdown-pessoa/dropdown-pessoa.component';
import { MatTreeModule } from '@angular/material/tree';

import { TreeModule } from 'primeng/tree';
import { DragDropModule as tulipa } from 'primeng/dragdrop';
import { PessoaFormComponent } from 'src/app/Pages/pessoa/pessoa-form/pessoa-form.component';

import { TabsModule } from 'ngx-tabset';
import { NgxMaskModule } from 'ngx-mask';
import { PessoaFisicaComplementosComponent } from 'src/app/Pages/pessoa/components/pessoa-fisica-complementos/pessoa-fisica-complementos.component';
import { PessoaJuridicaComplementosComponent } from 'src/app/Pages/pessoa/components/pessoa-juridica-complementos/pessoa-juridica-complementos.component';
import { PessoaOutrosComponent } from 'src/app/Pages/pessoa/components/pessoa-outros/pessoa-outros.component';
import { EnderecoSelectorComponent } from 'src/app/Pages/pessoa/components/endereco-selector/endereco-selector.component';
import { SeletorAutocompleteComponent } from 'src/app/Pages/pessoa/components/seletor-autocomplete/seletor-autocomplete.component';
import { PessoaEnderecosComponent } from 'src/app/Pages/pessoa/components/pessoa-enderecos/pessoa-enderecos.component';
import { DropdownAmbienteComponent } from 'src/app/Pages/empresa/components/dropdown-ambiente/dropdown-ambiente.component';
import { PessoaSearchModalComponent } from 'src/app/Pages/pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';

import { FilialFormComponent } from 'src/app/Pages/filial/filial-form/filial-form.component';
import { FilialListComponent } from 'src/app/Pages/filial/filial-list/filial-list.component';
import { PessoaContatosComponent } from 'src/app/Pages/pessoa/components/pessoa-contatos/pessoa-contatos.component';
import { MotoristaSearchModalComponent } from 'src/app/Pages/motorista/components/motorista-search-modal/motorista-search-modal.component';
import { TransportadorTntSearchModalComponent } from 'src/app/Pages/transportador-tnt/components/transportador-tnt-search-modal/transportador-tnt-search-modal.component';
import { ClienteSearchModalComponent } from 'src/app/Pages/cliente/components/cliente-search-modal/cliente-search-modal.component';
import { TransportadorFormDadosComponent } from 'src/app/Pages/transportador-tnt/components/transportador-form-dados/transportador-form-dados.component';
import { ClienteFormDadosComponent } from 'src/app/Pages/cliente/components/cliente-form-dados/clinte-form-dados.component';
import { SeletorPlacesSearchboxComponent } from 'src/app/Pages/shared/components/seletor-places-searchbox/seletor-places-searchbox.component';
import { SeletorPlacesServiceComponent } from 'src/app/Pages/shared/components/seletor-places-service/seletor-places-service.component';
import { ClienteSheetOcorrenciasComponent } from 'src/app/Pages/cliente/components/cliente-sheet-ocorrencias/cliente-sheet-ocorrencias.component';
import { TransportadorContaCorrenteComponent } from 'src/app/Pages/transportador-tnt/components/transportador-conta-corrente/transportador-conta-corrente.component';
import { TarefaHistoricoListComponent } from 'src/app/Pages/tarefa-historico/tarefa-historico-list/tarefa-historico-list.component';
import { TarefaHistoricoFormComponent } from 'src/app/Pages/tarefa-historico/tarefa-historico-form/tarefa-historico-form.component';
import { ProdutoEmbalagensListComponent } from 'src/app/Pages/produto/components/produto-embalagens-list/produto-embalagens-list.component';
import { ProdutoEmbalagensModalComponent } from 'src/app/Pages/produto/components/produto-embalagens-modal/produto-embalagens-modalcomponent';
import { ProdutoEmbalagenstModalContentComponent } from 'src/app/Pages/produto/components/produto-embalagens-modal/produto-embalagens-modal-content/produto-embalagens-modal-content.component';
import { ProdutoEmbalagensTntListComponent } from 'src/app/Pages/produto-tnt/components/produto-embalagens-tnt-list/produto-embalagens-tnt-list.component';
import { ProdutoEmbalagensTntModalContentComponent } from 'src/app/Pages/produto-tnt/components/produto-embalagens-tnt-modal/produto-embalagens-tnt-modal-content/produto-embalagens-tnt-modal-content.component';
import { ProdutoEmbalagensTntModalComponent } from 'src/app/Pages/produto-tnt/components/produto-embalagens-tnt-modal/produto-embalagens-tnt-modalcomponent';
import { PedidoFormComponent } from 'src/app/Pages/pedido/components/pedido-form/pedido-form.component';
import { PedidosCepsModalComponent } from 'src/app/Pages/pedido/components/pedido-ceps-modal/pedido-ceps-modal.component';
import { ItemPedidoComponent } from 'src/app/Pages/pedido/components/item-pedido/item-pedido.component';
import { PessoaSearchModalPlusComponent } from 'src/app/Pages/pessoa/components/pessoa-search-modal-plus/pessoa-search-modal-plus.component';
import { TransportadorTntSearchModalPlusComponent } from 'src/app/Pages/transportador-tnt/components/transportador-tnt-search-modal-plus/transportador-tnt-search-modal-plus.component';
import { MotoristaSearchModalPlusComponent } from 'src/app/Pages/motorista/components/motorista-search-modal-plus/motorista-search-modal-plus.component';
import { EnderecoSelectorPedidosComponent } from 'src/app/Pages/pedido/components/endereco-selector-pedidos/endereco-selector-pedidos.component';
import { OrdemServicoFormComponent } from 'src/app/Pages/ordem-servico/components/ordem-servico-form/ordem-servico-form.component';
import { EnderecoSelectorOrdemServicoComponent } from 'src/app/Pages/ordem-servico/components/endereco-selector-ordem-servico/endereco-selector-ordem-servico.component';
import { ProdutoTntSearchModalPlusComponent } from 'src/app/Pages/produto-tnt/components/produto-tnt-search-modal-plus/produto-tnt-search-modal-plus.component';
import { ProdutoTntFormComponent } from 'src/app/Pages/produto-tnt/produto-tnt-form/produto-tnt-form.component';
import { ListItemsPedidoComponent } from 'src/app/Pages/pedido/components/list-items-pedido/list-items-pedido.component';
import { VeiculoSearchModalPlusComponent } from 'src/app/Pages/veiculo/veiculo-search-modal-plus/veiculo-search-modal-plus.component';
import { VeiculoFormComponent } from 'src/app/Pages/veiculo/veiculo-form/veiculo-form.component';
import { NFeFormComponent } from 'src/app/Pages/NFe/components/nfe-form/nfe-form.component';
import { EnderecoSeletorNfeComponent } from 'src/app/Pages/NFe/components/endereco-selector-nfe/endereco-selector-nfe.component';
import { DocExtraDataComponent } from 'src/app/Pages/pedido/components/doc-extra-data/doc-extra-data.component';
import { ProdutoSearchModalPlusComponent } from 'src/app/Pages/produto/components/produto-search-modal-plus/produto-search-modal-plus.component';
import { NFSeFormComponent } from 'src/app/Pages/NFSe/components/nfse-form/nfse-form.component';
import { ProdutoFormComponent } from 'src/app/Pages/produto/produto-form/produto-form.component';
import { TransportadorCcItemsComponent } from 'src/app/Pages/transportador-tnt/components/conta-corrente/transportador-cc-items/transportador-cc-items.component';
import { TransCCModalComponent } from 'src/app/Pages/transportador-tnt/components/conta-corrente/transportaor-cc-items-form=modal/trans-cc-modal.component';
import { TccContentModalComponent } from 'src/app/Pages/transportador-tnt/components/conta-corrente/tcc-content-modal/tcc-content-modal.component';
import { RomaneioDeleteConfirmModalComponent } from 'src/app/Pages/roteirizacao/components/detalhes/romaneio-delete-confirm-modal/romaneio-delete-confirm-modal';
import { DetalhesParadaModalComponent } from 'src/app/Pages/roteirizacao/components/maps/components/detalhes-parada-modal/detalhes-parada-modal.component';
import { VeiculoTntSearchModalPlusComponent } from 'src/app/Pages/veiculo-tnt/components/veiculo-tnt-search-modal-plus/veiculo-tnt-search-modal-plus.component';
import { VeiculoTntFormComponent } from 'src/app/Pages/veiculo-tnt/veiculo-tnt-form/veiculo-tnt-form.component';
import { DtDocumentosListComponent } from 'src/app/Pages/dt/components/dt-documentos-list/dt-documentos-list.component';
import { MDfeListComponent } from 'src/app/Pages/dt/components/MDFe/mdfe-ist/mdfe-list.component';
import { MDfeModalComponent } from 'src/app/Pages/dt/components/MDFe/mdfe-modal/mdfe-modal.component';
import { SeletorMunicipiosModalComponent } from 'src/app/Pages/dt/components/MDFe/seletor-municipios-modal/seletor-municipios-modal.component';
import { MDfePercursoListComponent } from 'src/app/Pages/dt/components/MDFe/mdfe-percurso-list/mdfe-percurso-list.component';
import { DTContaListComponent } from 'src/app/Pages/dt/components/ContaCorrente/dt-conta-list/dt-conta-list.component';
import { DtContaModalComponent } from 'src/app/Pages/dt/components/ContaCorrente/dt-conta-modal/dt-conta-modal.component';
import { DTContaCorrenteListComponent } from 'src/app/Pages/dt/components/ContaCorrente/ContaCorrenteItems/dt-conta-corrente-list/dt-conta-corrente-list.component';
import { DtContaCorrenteModalComponent } from 'src/app/Pages/dt/components/ContaCorrente/ContaCorrenteItems/dt-conta-corrente-modal/dt-conta-corrente-modal.component';
import { ChartsModule } from 'ng2-charts';

import { Dashboard001Component } from 'src/app/Pages/dashboard/dashboard001/dashboard001.component';
import { CardPercentDashboardComponent } from 'src/app/Pages/shared/graficos/card-percent-dashboard/card-percent-dashboard.component';
import { MenuitemPlusComponent } from 'src/app/Pages/menuitem/menuitem-plus/menuitem-plus.component';
import { MenuitemPlusModalComponent } from 'src/app/Pages/menuitem/menuitem-plus/menuitem-plus-modal/menuitem-plus-modal.component';
import { MenuitemIconSeletorComponent } from 'src/app/Pages/menuitem/menuitem-plus/menuitem-icon-seletor/menuitem-icon-seletor.component';

import { MenuitemIconsetComponent } from 'src/app/Pages/menuitem/components/menuitem-iconset/menuitem-iconset.component';
import { FaturamentoParcelaasComponent } from 'src/app/Pages/faturamento/components/faturamento-parcelaas/faturamento-parcelaas.component';
import { FaturamentoParcelaasAuxComponent } from 'src/app/Pages/faturamento/components/faturamento-parcelaas-aux/faturamento-parcelaas-aux.component';
import { LinePercentDashboardComponent } from 'src/app/Pages/shared/graficos/line-perncent-dashboard/line-percent-dashboard.component';
import { RolesMenuitemComponent } from 'src/app/Pages/roles/components/roles-menuitem/roles-menuitem.component';
import { ClaimsForUserComponent } from 'src/app/Pages/claims/components/claims-for-user/claims-for-user.component';
import { EnderecoNormalizadorRoteirizacaoModalComponent } from 'src/app/Pages/roteirizacao/components/detalhes/endereco-normalizador-roteirizacao-modal/endereco-normalizador-roteirizacao-modal';
import { MatrixListaNotasModalComponent } from 'src/app/Pages/matrix-pendencia-page/components/matrix-lista-notas-modal/matrix-lista-notas-modal.component';
import { MatrixNotaFiscalModalComponent } from 'src/app/Pages/matrix-pendencia-page/components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';
import { NotaFiscalParticipanteComponent } from 'src/app/Pages/matrix-pendencia-page/components/nota-fiscal-participante/nota-fiscal-participante.component';
import { NotaFiscalOcorrenciaMatrixComponent } from 'src/app/Pages/matrix-pendencia-page/components/nota-fiscal-ocorrencia-matrix/nota-fiscal-ocorrencia-matrix.component';
import { GraphDshboard001Component } from 'src/app/Pages/shared/graficos/graph-dashboard-001/graph-dashboard-001.component';
import { TrackingChartComponent } from 'src/app/Pages/shared/graficos/tracking-chart/tracking-chart.component';
import { CMDashboard001Component } from 'src/app/Pages/comprovaMais/cm-dashboard001/cm-dashboard001.component';
import { RotasDoDiaChartComponent } from 'src/app/Pages/shared/graficos/rotas-do-dia-chart/rotas-do-dia-chart.component';
import { ServicosChartComponent } from 'src/app/Pages/shared/graficos/servicos-chart/servicos-chart.component';
import { MenuitemOptionsModalComponent } from 'src/app/Pages/menuitem/menuitem-options-modal/menuitem-options-modal.component';
import { MenuitemControlsComponent } from 'src/app/Pages/menuitem/menuitem-plus/menuitem-controls/menuitem-controls.component';
import { NotaFiscalOcorrenciaImagensComponent } from 'src/app/Pages/matrix-pendencia-page/components/nota-fiscal-ocorrencia-imagens/nota-fiscal-ocorrencia-imagens.component';
import { ConsultaNotaDiretaComponent } from 'src/app/Pages/nota-fiscal/components/consulta-nota-direta/consulta-nota-direta.component';
import { ConsultaNotaAvancadoComponent } from 'src/app/Pages/nota-fiscal/components/consulta-nota-avancado/consulta-nota-avancado.component';
import { ConsultaNotaGridComponent } from 'src/app/Pages/nota-fiscal/components/consulta-nota-grid/consulta-nota-grid.component';
import { CodigoClienteSerchModalBodyComponent } from 'src/app/Pages/codigo-cliente-serch-modal-body/codigo-cliente-serch-modal-body.component';
import { OcorrenciasTimelineComponent } from 'src/app/Pages/matrix-pendencia-page/components/ocorrencias-timeline/ocorrencias-timeline.component';
import { TenantClienteFormComponent } from 'src/app/Pages/tenant-cliente/tenant-cliente-form/tenant-cliente-form.component';
import { EnderecoSelectorTenantClienteComponent } from 'src/app/Pages/tenant-cliente/components/endereco-selector-tenant-cliente/endereco-selector-tenant-cliente.component';








@NgModule({
  declarations: [
    DtHeaderDirective,
    LeftToolboxFormComponent,
    ConfirmDeleteModalComponent,
    SeletorDropdownComponent,
    DropdownEmpresaComponent,
    DropdownTenantComponent,
    DropdownPessoaComponent,
    PessoaFormComponent,
    PessoaFisicaComplementosComponent,
    PessoaJuridicaComplementosComponent,
    PessoaOutrosComponent,
    EnderecoSelectorComponent,
    SeletorAutocompleteComponent,
    PessoaEnderecosComponent,
    DropdownAmbienteComponent,
    PessoaSearchModalComponent,
    PessoaSearchModalPlusComponent,
    ClienteSearchModalComponent,
    MotoristaSearchModalComponent,
    TransportadorTntSearchModalComponent,
    SeletorPlacesSearchboxComponent,
    SeletorPlacesServiceComponent,
    FilialFormComponent,
    FilialListComponent,
    PessoaContatosComponent,
    TransportadorFormDadosComponent,
    ClienteFormDadosComponent,
    ClienteSheetOcorrenciasComponent,
    TransportadorContaCorrenteComponent,
    TransportadorCcItemsComponent,
    TransCCModalComponent,
    TccContentModalComponent,
    TarefaHistoricoListComponent,
    TarefaHistoricoFormComponent,
    ProdutoEmbalagensListComponent,
    ProdutoEmbalagensModalComponent,
    ProdutoEmbalagenstModalContentComponent,
    ProdutoEmbalagensTntListComponent,
    ProdutoEmbalagensTntModalContentComponent,
    ProdutoEmbalagensTntModalComponent,
    PedidoFormComponent,
    EnderecoSelectorPedidosComponent,
    PedidosCepsModalComponent,
    ItemPedidoComponent,
    TransportadorTntSearchModalPlusComponent,
    MotoristaSearchModalPlusComponent,
    OrdemServicoFormComponent,
    EnderecoSelectorOrdemServicoComponent,
    ProdutoTntSearchModalPlusComponent,
    ProdutoTntFormComponent,
    ListItemsPedidoComponent,
    VeiculoSearchModalPlusComponent,
    VeiculoFormComponent,
    NFeFormComponent,
    EnderecoSeletorNfeComponent,
    DocExtraDataComponent,
    ProdutoSearchModalPlusComponent,
    NFSeFormComponent,
    ProdutoFormComponent,
    RomaneioDeleteConfirmModalComponent,
    DetalhesParadaModalComponent,
    VeiculoTntSearchModalPlusComponent,
    VeiculoTntFormComponent,
    DtDocumentosListComponent,
    MDfeListComponent,
    MDfeModalComponent,
    SeletorMunicipiosModalComponent,
    MDfePercursoListComponent,
    DTContaListComponent,
    DtContaModalComponent,
    DTContaCorrenteListComponent,
    DtContaCorrenteModalComponent,
    GraphDshboard001Component,
    Dashboard001Component,
    CardPercentDashboardComponent,
    MenuitemPlusComponent,
    MenuitemPlusModalComponent,
    MenuitemIconSeletorComponent,
    CMDashboard001Component,
    MenuitemIconsetComponent,
    FaturamentoParcelaasComponent,
    FaturamentoParcelaasAuxComponent,
    LinePercentDashboardComponent,
    RolesMenuitemComponent,
    ClaimsForUserComponent,
    EnderecoNormalizadorRoteirizacaoModalComponent,
    MatrixListaNotasModalComponent,
    MatrixNotaFiscalModalComponent,
    NotaFiscalParticipanteComponent,
    NotaFiscalOcorrenciaMatrixComponent,
    TrackingChartComponent,
    RotasDoDiaChartComponent,
    ServicosChartComponent,
    MenuitemOptionsModalComponent,
    MenuitemControlsComponent,
    NotaFiscalOcorrenciaImagensComponent,
    ConsultaNotaDiretaComponent,
    ConsultaNotaAvancadoComponent,
    ConsultaNotaGridComponent,
    CodigoClienteSerchModalBodyComponent,
    OcorrenciasTimelineComponent,
    TenantClienteFormComponent,
    EnderecoSelectorTenantClienteComponent
  ],
  imports: [
    ChartsModule,
    CommonModule,
    TreeModule,
    MatAutocompleteModule,
    MatCheckboxModule,
    MatCheckboxModule,
    MatButtonModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatTreeModule,

    MatRadioModule,
    MatSelectModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatGridListModule,
    MatCardModule,
    MatTabsModule,
    MatExpansionModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatIconModule,
    FormsModule, ReactiveFormsModule,
    tulipa,
    NgbPaginationModule,
    NgxMaskModule.forRoot({
      dropSpecialCharacters: false
    }),

    TabsModule.forRoot()


  ],
  exports: [
    DetalhesParadaModalComponent,
    DtHeaderDirective,
    LeftToolboxFormComponent,
    ConfirmDeleteModalComponent,
    PessoaFormComponent,
    PessoaFisicaComplementosComponent,
    PessoaJuridicaComplementosComponent,
    PessoaOutrosComponent,
    EnderecoSelectorComponent,
    SeletorAutocompleteComponent,
    PessoaEnderecosComponent,
    DropdownAmbienteComponent,
    PessoaSearchModalComponent,
    ClienteSearchModalComponent,
    MotoristaSearchModalComponent,
    TransportadorTntSearchModalComponent,
    SeletorPlacesSearchboxComponent,
    SeletorPlacesServiceComponent,
    FilialFormComponent,
    FilialListComponent,
    PessoaContatosComponent,
    ClienteFormDadosComponent,
    TransCCModalComponent,
    TccContentModalComponent,
    TarefaHistoricoListComponent,
    TarefaHistoricoFormComponent,
    ProdutoEmbalagensListComponent,
    ProdutoEmbalagensModalComponent,
    ProdutoEmbalagenstModalContentComponent,
    ProdutoEmbalagensTntListComponent,
    ProdutoEmbalagensTntModalContentComponent,
    ProdutoEmbalagensTntModalComponent,
    PedidoFormComponent,
    EnderecoSelectorPedidosComponent,
    PedidosCepsModalComponent,
    PessoaSearchModalPlusComponent,
    TransportadorTntSearchModalPlusComponent,
    MotoristaSearchModalPlusComponent,
    OrdemServicoFormComponent,
    VeiculoTntFormComponent,
    MatAutocompleteModule,
    MatCheckboxModule,
    MatCheckboxModule,
    MatButtonModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatFormFieldModule,
    NgbPaginationModule,

    MatRadioModule,
    MatSelectModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatGridListModule,
    MatCardModule,
    MatTabsModule,
    MatExpansionModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatIconModule,
    DropdownEmpresaComponent,
    DropdownTenantComponent,
    DropdownPessoaComponent,
    SeletorDropdownComponent,
    MatTreeModule,
    TreeModule,
    tulipa,
    ClienteSheetOcorrenciasComponent,
    TransportadorContaCorrenteComponent,
    TransportadorCcItemsComponent,
    ItemPedidoComponent,
    EnderecoSelectorOrdemServicoComponent,
    ProdutoTntSearchModalPlusComponent,
    ProdutoTntFormComponent,
    ListItemsPedidoComponent,
    VeiculoSearchModalPlusComponent,
    VeiculoFormComponent,
    NFeFormComponent,
    EnderecoSeletorNfeComponent,
    DocExtraDataComponent,
    ProdutoSearchModalPlusComponent,
    NFSeFormComponent,
    ProdutoFormComponent,
    RomaneioDeleteConfirmModalComponent,
    VeiculoTntSearchModalPlusComponent,
    DtDocumentosListComponent,
    MDfeListComponent,
    MDfeModalComponent,
    SeletorMunicipiosModalComponent,
    MDfePercursoListComponent,
    DTContaListComponent,
    DtContaModalComponent,
    DTContaCorrenteListComponent,
    DtContaCorrenteModalComponent,
    GraphDshboard001Component,
    Dashboard001Component,
    CardPercentDashboardComponent,
    MenuitemPlusComponent,
    MenuitemPlusModalComponent,
    MenuitemIconSeletorComponent,
    CMDashboard001Component,
    MenuitemIconsetComponent,
    FaturamentoParcelaasComponent,
    FaturamentoParcelaasAuxComponent,
    LinePercentDashboardComponent,
    RolesMenuitemComponent,
    ClaimsForUserComponent,
    EnderecoNormalizadorRoteirizacaoModalComponent,
    MatrixListaNotasModalComponent,
    MatrixNotaFiscalModalComponent,
    NotaFiscalParticipanteComponent,
    NotaFiscalOcorrenciaMatrixComponent,    
    TrackingChartComponent,
    RotasDoDiaChartComponent,
    ServicosChartComponent,
    MenuitemOptionsModalComponent,
    MenuitemControlsComponent,
    NotaFiscalOcorrenciaImagensComponent,
    ConsultaNotaDiretaComponent,
    ConsultaNotaAvancadoComponent,
    ConsultaNotaGridComponent,
    CodigoClienteSerchModalBodyComponent,
    OcorrenciasTimelineComponent,
    TenantClienteFormComponent,
    EnderecoSelectorTenantClienteComponent
  ]
})
export class SharedModule { }
