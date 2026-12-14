import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NgbDateAdapter,
  NgbDateNativeAdapter,
  NgbDatepickerModule,
  NgbModule,
  NgbPaginationModule,
} from '@ng-bootstrap/ng-bootstrap';
import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { RegiaoEntregaComponent } from './regiao-entrega.component';
import { RegiaoEntregaListComponent } from './regiao-entrega-list/regiao-entrega-list.component';
import { RegiaoEntregaFormComponent } from './regiao-entrega-form/regiao-entrega-form.component';
import { TabsModule } from 'ngx-tabset';
import { RegiaoEntregaRoutingModule } from './regiao-entrega-routing.module';
import { TableRoutingModule } from 'src/app/DemoPages/Material/Datatable/table/table-routing.module';
import { RegularModule } from 'src/app/DemoPages/Tables/regular/regular.module';

@NgModule({
  declarations: [
    RegiaoEntregaComponent,
    RegiaoEntregaListComponent,
    RegiaoEntregaFormComponent,
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    RegiaoEntregaRoutingModule,
    TableRoutingModule,
    PageTitleModule,
    FormsModule,
    ReactiveFormsModule,
    RegularModule,
    TabsModule.forRoot(),
  ],
  providers: [{ provide: NgbDateAdapter, useClass: NgbDateNativeAdapter }],
  exports: [NgbPaginationModule, SharedModule, NgbDatepickerModule],
})
export class RegiaoEntregaModule {}
