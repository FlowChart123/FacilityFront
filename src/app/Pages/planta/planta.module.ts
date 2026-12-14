import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar  } from '@ng-bootstrap/ng-bootstrap';
import { RegularModule } from 'src/app/DemoPages/Tables/regular/regular.module';

import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { PlantaComponent } from './planta.component';
import { PlantaListComponent } from './planta-list/planta-list.component';
import { PlantaFormComponent } from './planta-form/planta-form.component';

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
import { PlantaRoutingModule } from './planta-routing.module';
import { PlantaDepositoListComponent } from './components/plantadeposito-list/plantadepositoa-list.component';
import { PlantaDepositoFormComponent } from './components/plantadeposito-form/plantadeposito-form.component';
import { DepositoPadraoListComponent } from './components/depositopadrao-list/depositopadrao-list.component';
import { DepositoPadraoFormComponent } from './components/depositopadrao-form/depositopadrao-form.component';
import { DepositoPadraoEnderecosModalComponent } from './components/depositopadrao-enderecos-modal/depositopadrao-enderecos-modal.component';
import { InsercaoManualFormComponent } from './components/insercaomanual-form/insercaomanual-form.component';




@NgModule({
  declarations: [
    PlantaComponent,
    PlantaListComponent,
    PlantaFormComponent,      
    PlantaDepositoListComponent,
    PlantaDepositoFormComponent,
    DepositoPadraoListComponent,
    DepositoPadraoFormComponent,
    DepositoPadraoEnderecosModalComponent,
    InsercaoManualFormComponent
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    PlantaRoutingModule,
    CommonModule,        
    CommonModule,  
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
export class PlantaModule { }
