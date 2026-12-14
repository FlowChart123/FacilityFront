import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TabsModule } from 'ngx-tabset';
import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { RomaneioCargaComponent } from './romaneio-carga.component';
import { RomaneioCargaRoutingModule } from './romaneio-carga-routing.module';

@NgModule({
  declarations: [RomaneioCargaComponent],
  imports: [
    CommonModule,
    NgbModule,
    TabsModule.forRoot(),
    SharedModule,
    RomaneioCargaRoutingModule,
    PageTitleModule
  ],
  exports: [SharedModule]
})
export class RomaneioCargaModule { }
