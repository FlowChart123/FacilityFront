import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar  } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import {TabsModule} from 'ngx-tabset';

import { MapsRoteirizacaoComponent } from './maps-roteirizacao.component';
import { MapsRoutingModule } from './maps-routing.module';
import { MapsRoteirizacaoSeletorComponent } from '../components/maps-roteirizacao-seletor/maps-roteirizacao-seletor.component';
import { FormsModule } from '@angular/forms';





@NgModule({
  declarations: [       
       MapsRoteirizacaoComponent,
       MapsRoteirizacaoSeletorComponent,       

  ],
  imports: [     
    MapsRoutingModule,
    CommonModule,
    FormsModule,    
    SharedModule,
    TabsModule.forRoot()      
  ],
  providers: [{provide: NgbDateAdapter, useClass: NgbDateNativeAdapter}],
  exports:[NgbPaginationModule, SharedModule, NgbDatepickerModule] 
})
export class MapsModule { }
