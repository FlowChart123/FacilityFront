import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar  } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import {TabsModule} from 'ngx-tabset';
import { FormsModule } from '@angular/forms';
import { MapsDiretoComponent } from './maps-direto.component';
import { MapsDiretoRoutingModule } from './maps-direto-routing.module';





@NgModule({
  declarations: [       
       MapsDiretoComponent,       
  ],
  imports: [     
    MapsDiretoRoutingModule,
    CommonModule,
    FormsModule,    
    SharedModule,
    TabsModule.forRoot()      
  ],
  providers: [{provide: NgbDateAdapter, useClass: NgbDateNativeAdapter}],
  exports:[NgbPaginationModule, SharedModule, NgbDatepickerModule] 
})
export class MapsDiretoModule { }
