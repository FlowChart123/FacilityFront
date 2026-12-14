import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDatepickerModule, NgbModule, NgbPagination, NgbPaginationModule, NgbDateStruct, NgbCalendar  } from '@ng-bootstrap/ng-bootstrap';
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
import { RoteirizacaoComponent } from './roteirizacao/roteirizacao.component';
import { RoteirizacaoRoutingModule } from './roteirizacao-routing.module';
import { RoteirizarSelectPanelComponent } from './components/roteirizar-select-panel/roteirizar-select-panel.component';
import { LastmileGridComponent } from './components/detalhes/lastmile-grid/lastmile-grid.component';
import { GridDocumentDetailsComponent } from './components/detalhes/documentos_detalhes/grid-document-details/grid-document-details.component';
import { BasecepGridComponent } from './components/detalhes/basecep-grid/basecep-grid.component';
import { FilialDestinoGridComponent } from './components/detalhes/filial-destino-grid/filial-destino-grid.component';
import { DestinatarioGridComponent } from './components/detalhes/destinatario-grid/destinatario-grid.component';
import { UfMunicipioGridComponent } from './components/detalhes/uf-municipio-grid/uf-municipio-grid.component';
import { GridDocCepsComponent } from './components/detalhes/documentos_detalhes/grid-doc-ceps/grid-doc-ceps.component';
import { GridDocDestinatarioComponent } from './components/detalhes/documentos_detalhes/grid-doc-destinatario/grid-doc-destinatario.component';
import { GridDocFiliaisDestinoComponent } from './components/detalhes/documentos_detalhes/grid-doc-filiais-destino/grid-doc-filiais-destino.component';
import { GridDocUfmunicipioComponent } from './components/detalhes/documentos_detalhes/grid-doc-ufmunicipio/grid-doc-ufmunicipio.component';
import { RoteirizacaoKanbanComponent } from './components/detalhes/roteirizacao-kanban/roteirizacao-kanban.component';
import { RotaDetalhesModalComponent } from './roteirizacao/rota-detalhes-modal/rota-detalhes-modal.component';
import { ImpressoSeletorComponent } from './components/detalhes/impresso-seletor/impresso-seletor.component';
import { MapaDinamicoPreviewComponent } from './components/mapa-dinamico-preview/mapa-dinamico-preview.component';





@NgModule({
  declarations: [
    
       RoteirizacaoComponent,
       RoteirizarSelectPanelComponent,
       LastmileGridComponent,
       GridDocumentDetailsComponent,
       BasecepGridComponent,
       FilialDestinoGridComponent,
       DestinatarioGridComponent,
       UfMunicipioGridComponent,       
       GridDocCepsComponent,
       GridDocDestinatarioComponent,
       GridDocFiliaisDestinoComponent,
       GridDocUfmunicipioComponent,
       RoteirizacaoKanbanComponent,   
       RotaDetalhesModalComponent, ImpressoSeletorComponent, MapaDinamicoPreviewComponent,     
  ],
  imports: [
    
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,    
    CommonModule,        
    CommonModule,    
    RoteirizacaoRoutingModule,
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
export class RoteirizacaoModule { }
