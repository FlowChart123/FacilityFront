import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar, NgbHighlight  } from '@ng-bootstrap/ng-bootstrap';
import { TableRoutingModule } from 'src/app/DemoPages/Material/Datatable/table/table-routing.module';
import { RegularModule } from 'src/app/DemoPages/Tables/regular/regular.module';
import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { ContasAPagarComponent } from './contas-a-pagar.component';
import { ContasAPagarListComponent } from './contas-a-pagar-list/contas-a-pagar-list.component';
import { ContasAPagarFormComponent } from './contas-a-pagar-form/contas-a-pagar-form.component';
import { TituloRateioModalComponent } from './components/titulo-rateio-modal/titulo-rateio-modal.component';
import { TituloParcelaGerarModalComponent } from './components/titulo-parcela-gerar-modal/titulo-parcela-gerar-modal.component';
import {TabsModule} from 'ngx-tabset';
import { ContasAPagarRoutingModule } from './contas-a-pagar-routing.module';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@NgModule({
  declarations: [
    ContasAPagarComponent,
    ContasAPagarListComponent,
    ContasAPagarFormComponent,
    TituloRateioModalComponent,
    TituloParcelaGerarModalComponent
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    ContasAPagarRoutingModule,
    TableRoutingModule,   
    PageTitleModule,
    FormsModule, 
    ReactiveFormsModule,
    RegularModule,       
    TabsModule.forRoot(),
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule
  ],
  providers: [{provide: NgbDateAdapter, useClass: NgbDateNativeAdapter}],
  exports:[NgbPaginationModule, SharedModule, NgbDatepickerModule] 
})
export class ContasAPagarModule { }

