

import { Component, Input, OnInit, QueryList, ViewChildren } from '@angular/core';
import { formatNumber } from '@angular/common';
import { Inject, LOCALE_ID } from '@angular/core';
import { RoteirizacaoDetalhesService } from 'src/app/Business/DataServices/RoteirizacaoDetalhesService';
import { RoteirizarSelectPanelComponent } from '../../roteirizar-select-panel/roteirizar-select-panel.component';
import { GridDocumentDetailsComponent } from '../documentos_detalhes/grid-document-details/grid-document-details.component';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { SharedData } from 'src/app/Business/Services/SharedData';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { RoteirizacaoDocumentosService } from 'src/app/Business/DataServices/RoteirizacaoDocumentosService';
import { GridDocCepsComponent } from '../documentos_detalhes/grid-doc-ceps/grid-doc-ceps.component';
import { IRoteirizacaoDetalhe } from 'src/app/Business/Interfaces/IRoteirizacaoDetalhes';

@Component({
  selector: 'app-basecep-grid',
  templateUrl: './basecep-grid.component.html',
  styleUrls: ['./basecep-grid.component.sass'],
  providers: [RoteirizacaoDetalhesService, RoteirizacaoDocumentosService, RoteirizacaoService, SharedData, EventEmitterService]
})
export class BasecepGridComponent  implements OnInit , IRoteirizacaoDetalhe {

  @Input() Seletor: RoteirizarSelectPanelComponent;
  @ViewChildren(GridDocCepsComponent) detalhesChild!: QueryList<GridDocCepsComponent>;

  _data = [];
  @Input() set data(vr: any[]) {
    vr.map(x => {
      x.selected = false;
      x.details=[];
    });

    this._data = vr;
  }
  get data(): any[] {
    return this._data;
  }

  @Input() agrupamento;
  checkAll = false;
  constructor(@Inject(LOCALE_ID) public locale: string,
    private servico: RoteirizacaoDetalhesService,
    private servicoDoc: RoteirizacaoDocumentosService,
    private roteirizacaoService: RoteirizacaoService) { }
  UnsetDestinatarios(id: any) {
    alert(id);
  }
  detalhes = [];

  ngOnInit(): void {
      
  }

  NumberFmt(d) {
    return formatNumber(d, this.locale,
      '0.1-2');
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
      let send = this.Seletor.GetFilterRaw() as any;
      let _pessoasid = '';      
      selecionados.forEach(ff => {
        _pessoasid += "'" + ff.grupoId + "',";
      })
      if (_pessoasid != '') _pessoasid = _pessoasid.slice(0, -1);
      send.pessoasIds = _pessoasid;
      

      let _grupos='';
      selecionados.forEach(ff => {
        _grupos += "'" + ff.cabecalho + "',";
      })      
      if (_grupos != '') _grupos = _grupos.slice(0, -1);
      send.detalheGrupo=_grupos; 

      this.servico.DetalhesForCep(this.Seletor.exibicao, send).subscribe(px => {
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

  GetDetails(item) {
    
    if (item.selected == true) {
      let send = this.Seletor.GetFilterRaw() as any;
      send.detalheGrupo = item.cabecalho;
      send.bairroId = item.bairroId;
      this.servicoDoc.ForBaseCep(this.Seletor.exibicao, send).subscribe(px => {      
        item.details = px;
      });
    }
    else {
      item.details = [];
    }
    setTimeout(() => {
      // if (item.selected==true) {
      //   this.SelecionouDoc();  
      // }
    }, 1000);
    
  }

  SelecionouDoc()
  {       
    let filtro = [];
    this.detalhesChild.forEach(p=>{      
      let f = p.data.filter(px=>{
        return px.selected==true;
      });
      if (f.length>0)
      {
        f.map(a=>{
          filtro.push(a);
        })
      }
    });
    let str="";
    let _docs=[];
    filtro.forEach(p=>{
      str+= "'" + p.documentoIdB.toString() + "',";
      _docs.push(p.documentoIdB);
    });  
      
    if (str != '') str = str.slice(0, -1);
    if (str != ''){
      let vr={
        docs:str
      }      
      this.roteirizacaoService.RomaneioSaldo(vr).subscribe(px=>{          
           let saldo={
          saldoRomaneio: px,
          documentos: _docs,
          romaneio:null,
          edicao:false
        }
        EventEmitterService.get('saldoRomaneio').emit(saldo); 
      });    
      EventEmitterService.get('rightpanel').emit(null);  
    }
    else{
      EventEmitterService.get('saldoRomaneio').emit(null); 
    }
    
  }

  splitContent(d,n)
  {

    if (d) {
      return (d.substring(0,n));
    }
    else
    return "";
  }


  Reset()
  {
    this.checkAll=false;
    this.data.map(px=>{
      px.selected=false;      
      px.details=[];
    })
    this.detalhes=[];
  }
  
  
}




