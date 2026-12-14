import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar  } from '@ng-bootstrap/ng-bootstrap';
import { TableRoutingModule } from 'src/app/DemoPages/Material/Datatable/table/table-routing.module';
import { RegularModule } from 'src/app/DemoPages/Tables/regular/regular.module';

import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { CepComponent } from './cep.component';
import { CepListComponent } from './cep-list/cep-list.component';
import { CepFormComponent } from './cep-form/cep-form.component';

import {TabsModule} from 'ngx-tabset';

import { CepRoutingModule } from './cep-routing.module';
import { DropdownPesquisaComponent } from './components/dropdown-pesquisa/dropdown-pesquisa.component';
import { CepListTopSeletorComponent } from './components/dropdown-pesquisa/cep-list-top-seletor/cep-list-top-seletor.component';




@NgModule({
  declarations: [
    CepComponent,
    CepListComponent,
    CepFormComponent, 
    DropdownPesquisaComponent, CepListTopSeletorComponent,    
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    CepRoutingModule,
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
export class CepModule { }









