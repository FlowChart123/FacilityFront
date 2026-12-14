import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { KpiCtesEmitidosPageComponent } from './kpi-ctes-emitidos-page.component';
import { KpiCtesEmitidosAjudaComponent } from './kpi-ctes-emitidos-ajuda.component';
import { KpiCtesEmitidosRoutingModule } from './kpi-ctes-emitidos-routing.module';

@NgModule({
  declarations: [KpiCtesEmitidosPageComponent, KpiCtesEmitidosAjudaComponent],
  imports: [
    CommonModule,
    FormsModule,
    NgbModule,
    SharedModule,
    PageTitleModule,
    KpiCtesEmitidosRoutingModule
  ],
  exports: [KpiCtesEmitidosPageComponent, KpiCtesEmitidosAjudaComponent]
})
export class KpiCtesEmitidosModule { }
