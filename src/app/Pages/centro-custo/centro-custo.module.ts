import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar  } from '@ng-bootstrap/ng-bootstrap';
import { TableRoutingModule } from 'src/app/DemoPages/Material/Datatable/table/table-routing.module';
import { RegularModule } from 'src/app/DemoPages/Tables/regular/regular.module';
import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { CentroCustoComponent } from './centro-custo.component';
import { CentroCustoListComponent } from './centro-custo-list/centro-custo-list.component';
import { CentroCustoFormComponent } from './centro-custo-form/centro-custo-form.component';
import {TabsModule} from 'ngx-tabset';
import { CentroCustoRoutingModule } from './centro-custo-routing.module';

@NgModule({
  declarations: [
    CentroCustoComponent,
    CentroCustoListComponent,
    CentroCustoFormComponent,      
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    CentroCustoRoutingModule,
    CommonModule,        
    CommonModule,
    TableRoutingModule,   
    PageTitleModule,FormsModule, ReactiveFormsModule,
    CommonModule, NgbModule, RegularModule,       
    TabsModule.forRoot()      
  ],
  providers: [{provide: NgbDateAdapter, useClass: NgbDateNativeAdapter}],
  exports:[NgbPaginationModule, SharedModule, NgbDatepickerModule] 
})
export class CentroCustoModule { }







