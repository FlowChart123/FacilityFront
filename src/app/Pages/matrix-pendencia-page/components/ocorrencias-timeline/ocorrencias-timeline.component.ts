import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NotaFiscalOcorrenciaImagensComponent } from '../nota-fiscal-ocorrencia-imagens/nota-fiscal-ocorrencia-imagens.component';

@Component({
  selector: 'app-ocorrencias-timeline',
  templateUrl: './ocorrencias-timeline.component.html',
  styleUrls: ['./ocorrencias-timeline.component.css']
})
export class OcorrenciasTimelineComponent implements OnInit {

  @ViewChild("imagens") imagens: NotaFiscalOcorrenciaImagensComponent;

  @Input() data;

  constructor() { }

  ngOnInit(): void {
  }
  
  AbrirImagens(item)
  {      
    this.imagens.open(item.arquivos);
  }
  getArquivosVisiveis(item)
  {
    if (item.arquivos && item.arquivos.length>0) return true;
    else return false;
  }

}
