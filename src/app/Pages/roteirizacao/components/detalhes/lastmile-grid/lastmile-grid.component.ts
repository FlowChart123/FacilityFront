import { ChangeDetectorRef, Component, Input, OnInit, QueryList, ViewChildren } from '@angular/core';
import { Inject, LOCALE_ID } from '@angular/core';
import { RoteirizacaoDetalhesService } from 'src/app/Business/DataServices/RoteirizacaoDetalhesService';
import { RoteirizarSelectPanelComponent } from '../../roteirizar-select-panel/roteirizar-select-panel.component';
import { GridDocumentDetailsComponent } from '../documentos_detalhes/grid-document-details/grid-document-details.component';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { SharedData } from 'src/app/Business/Services/SharedData';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { RoteirizacaoDocumentosService } from 'src/app/Business/DataServices/RoteirizacaoDocumentosService';
import { GeneralGridComponent } from '../general-grid/general-grid.component';
import { IRoteirizacaoDetalhe } from 'src/app/Business/Interfaces/IRoteirizacaoDetalhes';

@Component({
  selector: 'app-lastmile-grid',
  templateUrl: './lastmile-grid.component.html',
  styleUrls: ['./lastmile-grid.component.sass'],
  providers: [RoteirizacaoDetalhesService, RoteirizacaoDocumentosService, RoteirizacaoService, SharedData, EventEmitterService]
})
export class LastmileGridComponent extends GeneralGridComponent<GridDocumentDetailsComponent> implements OnInit, IRoteirizacaoDetalhe {

  selectAllDocs = false;
  @Input() Seletor: RoteirizarSelectPanelComponent;
  @ViewChildren(GridDocumentDetailsComponent) detalhesChild!: QueryList<GridDocumentDetailsComponent>;

  constructor(@Inject(LOCALE_ID) public locale2: string,
    private servico: RoteirizacaoDetalhesService,
    private servicoDoc: RoteirizacaoDocumentosService,
    private change: ChangeDetectorRef,
    private roteirizacaoService2: RoteirizacaoService) {
    super(locale2, roteirizacaoService2);
  
  }

  UnsetDestinatarios(id: any) {    
    this.detalhes.map(a=>{
      if (a.details){
        a.details.map(b=>{
          if (b.destinatarioId==id){
            b.selected=false;
          }
        })
      }
    })
    this.SelecionouDoc();
    //this.SelecionChange();
  }

  //TODO: REVERB
  SetAllDocs(f) {    
    this.GetDetailsSelecteds(f).then(p => {
      setTimeout(() => {
        this.SelecionouDoc();
      }, 1200);

    })
  }


  GetDetailsSelecteds(f) {
    return new Promise((resolve, reject) => {
      let grupoId = f.grupoId;      
      let filtro = this.detalhes.filter(p => { return p.grupoId == grupoId });
      filtro.map(px => {
        px.selected = !px.selected;
        if (px.selected == true) {
          this.GetDetails(px, true);
        }
        else {
          px.details = [];
        }
      });

      resolve(true);
    });
  }



  ngOnInit(): void {
    this.change.detectChanges();
    this.detalhesComponents = this.detalhesChild;
  }


  SelectAllItems() {        
    this._data.map(x => {
      x.selected = this.checkAll;
    });
    this.SelecionChange();
  }

 
  SelecionChange() {    
    let selecionados = this._data.filter(p => {
      return p.selected == true;
    })
    if (selecionados.length == this._data.length) {
      this.checkAll = true;
    }
    else this.checkAll = false;
    

    if (selecionados && selecionados.length > 0) {
      let send = this.Seletor.GetFilterRaw();

      let _pessoasid = '';
      selecionados.forEach(ff => {
        _pessoasid += "'" + ff.grupoId + "',";
      })
      if (_pessoasid != '') _pessoasid = _pessoasid.slice(0, -1);
      send.pessoasIds = _pessoasid;      
      this.servico.DetalhesForLastmile(send).subscribe(px => {
        this.detalhes = px;
      });
    }
    else {
      this.detalhes = [];
    }

    setTimeout(() => {
      this.SelecionouDoc();
    }, 1000);
  }


  GetDetails(item, autoselect = false) {
    
    if (item.selected == true) {
      let send = this.Seletor.GetFilterRaw() as any;      
      send.detalheGrupo = item.grupoId;
      send.bairroId = item.bairroId;      
      this.servicoDoc.ForLastMile(send).subscribe(px => {
        item.details = px;
        if (autoselect == true) {
          item.allsets=true;
          item.details.map(pp => {
            pp.selected = true;
          })
        }
        else
        {
          item.allsets=false;
        }
      });
    }
    else {
      item.details = [];
    }
    setTimeout(() => {
      this.SelecionouDoc();
    }, 1000);

  }


}
