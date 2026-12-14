import { Component, OnInit } from '@angular/core';
import { ClienteTntService } from 'src/app/Business/DataServices/ClienteTntService';

@Component({
  selector: 'app-cliente-sheet-ocorrencias',
  templateUrl: './cliente-sheet-ocorrencias.component.html',  
  providers: [ClienteTntService]
})
export class ClienteSheetOcorrenciasComponent implements OnInit {

  constructor(private clienteTntService: ClienteTntService) { }

  ngOnInit(): void {
  }

  data=[];

  Load(id){  
    this.clienteTntService.SheetOcorrencias(id).subscribe(px=>{
      this.data=px;
    })
  }
  ChangeDropdown(qual, evento) {
    if (qual == 'CondicaoFaturamento') {
      //this.form.controls["condicaoFaturamentoId"].setValue(evento.id);
    }
  }

  GetOcorrenciaName(o){
    return o.ocorrenciaId + " - " + o.ocorrenciaName;
  }  
}
