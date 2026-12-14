import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  NgbDateAdapter,
  NgbDateNativeAdapter,
  NgbDatepickerModule,
  NgbModule,
  NgbPagination,
  NgbPaginationModule,
  NgbDateStruct,
  NgbCalendar,
  NgbAccordion,
  NgbPanel,
} from "@ng-bootstrap/ng-bootstrap";
import { TableRoutingModule } from "src/app/DemoPages/Material/Datatable/table/table-routing.module";
import { RegularModule } from "src/app/DemoPages/Tables/regular/regular.module";

import { PageTitleModule } from "src/app/Layout/Components/page-title/page-title.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { SharedModule } from "src/app/Business/Shared/shared-module/shared.module";
import { CtesComponent } from "./ctes.component";
import { CtesListComponent } from "./ctes-list/ctes-list.component";
import { CtesFormComponent } from "./ctes-form/ctes-form.component";

import { TabsModule } from "ngx-tabset";

import { CtesRoutingModule } from "./ctes-routing.module";
import { NfesDisponiveisComponent } from "./nfes-disponiveis/nfes-disponiveis.component";
import { EnvolvidosComponent } from "./envolvidos/envolvidos.component";
import { CteEnderecoServicoComponent } from './cte-endereco-servico/cte-endereco-servico.component';
import { CteLocaisColetaEntregaComponent } from './cte-locais-coleta-entrega/cte-locais-coleta-entrega.component';

@NgModule({
  declarations: [
    CtesComponent,
    CtesListComponent,
    CtesFormComponent,
    NfesDisponiveisComponent,
    EnvolvidosComponent,
    CteEnderecoServicoComponent,
    CteLocaisColetaEntregaComponent,
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    CtesRoutingModule,
    CommonModule,
    CommonModule,
    TableRoutingModule,
    PageTitleModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    NgbModule,
    RegularModule,
    

    TabsModule.forRoot(),
  ],
  providers: [{ provide: NgbDateAdapter, useClass: NgbDateNativeAdapter }],
  exports: [NgbPaginationModule, SharedModule, NgbDatepickerModule],
})
export class CtesModule {}
