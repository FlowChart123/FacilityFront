import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar  } from '@ng-bootstrap/ng-bootstrap';
import { TableRoutingModule } from 'src/app/DemoPages/Material/Datatable/table/table-routing.module';
import { RegularModule } from 'src/app/DemoPages/Tables/regular/regular.module';

import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';

import {TabsModule} from 'ngx-tabset';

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
import { NgxMaskModule } from 'ngx-mask';
import { FilialLastmileGrupoFormComponent } from './filial-lastmile-grupo-form/filial-lastmile-grupo-form.component';
import { FilialLastmileGrupoListComponent } from './filial-lastmile-grupo-list/filial-lastmile-grupo-list.component';
import { FilialLasmileGrupoRoutingModule } from './filial-lastmile-grupo-routing.module';
import { FilialLasmileGrupoComponent } from './filial-lastmile-grupo.component';
import { FilialLastmileGrupoItemListComponent } from './components/filial-lastmile-grupo-items-list/filial-lastmile-grupo-item-list.component';
import { FilialLastmileGrupoItemFormComponent } from './components/filial-lastmile-grupo-item-form/filial-lastmile-grupo-item-form.component';
import { FilialLastmileSearchModalComponent } from '../filial-lastmile/components/filial-lastmile-search-modal/filial-lastmile-search-modal.component';






@NgModule({
  declarations: [
    FilialLastmileGrupoFormComponent,
    FilialLastmileGrupoListComponent,
    FilialLasmileGrupoComponent,
    FilialLastmileGrupoItemListComponent,
    FilialLastmileGrupoItemFormComponent,
    FilialLastmileSearchModalComponent
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    FilialLasmileGrupoRoutingModule,
    CommonModule,        
    CommonModule,
    TableRoutingModule,   
    PageTitleModule,FormsModule, ReactiveFormsModule,
    CommonModule, NgbModule, RegularModule,    
    MatAutocompleteModule,
    MatCheckboxModule,
    MatCheckboxModule,
    MatButtonModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatFormFieldModule,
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
    NgxMaskModule.forRoot({
      dropSpecialCharacters: false
    }),

    TabsModule.forRoot()      
  ],
  providers: [{provide: NgbDateAdapter, useClass: NgbDateNativeAdapter}],
  exports:[NgbPaginationModule, SharedModule, NgbDatepickerModule] 
})
export class FilialLasmileGrupoModule { }
