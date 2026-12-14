import { Component, Input, OnInit, Query, QueryList } from '@angular/core';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { SharedData } from 'src/app/Business/Services/SharedData';
import { formatNumber } from '@angular/common';
import { Inject, LOCALE_ID } from '@angular/core';

@Component({
  selector: 'app-general-grid',
  templateUrl: './general-grid.component.html',
  styleUrls: ['./general-grid.component.sass']
})
export abstract class GeneralGridComponent<T>  {

  @Input() agrupamento;
  detalhesComponents: QueryList<T>;

  checkAll = false;
  detalhes = [];

  _data = [];
  @Input() set data(vr: any[]) {
    vr.map(x => {
      x.selected = false;
    });

    this._data = vr;
  }
  get data(): any[] {
    return this._data;
  }


  constructor(@Inject(LOCALE_ID) public locale: string,
    private roteirizacaoService: RoteirizacaoService)
  {

  }

  SelecionouDoc()
  {      
    
    let filtro = [];
    this.detalhesComponents.forEach(p=>{    
      if (!p['data'] || p['data'].length==0) return;  
      let f = p['data'].filter(px=>{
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
    if (str.trim() != ''){      

      let vr={
        docs: str
      }       
      



      this.roteirizacaoService.RomaneioSaldo(vr).subscribe(px=>{                                   
          let saldo={
            saldoRomaneio:px,
            documentos:_docs,
            romaneio:null,
            edicao:false
          };
          EventEmitterService.get('rightpanel').emit(null);  
          EventEmitterService.get('saldoRomaneio').emit(saldo);  
      });          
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

  //TODO: REVERB
  // getSaldoRomaneio()
  // {
  //   return SharedData.saldoRomaneio;
  // }

  NumberFmt(d) {
    return formatNumber(d, this.locale,
      '0.1-2');
  }

  abstract GetDetails(item);
  abstract SelecionChange();
  abstract SelectAllItems();
}


