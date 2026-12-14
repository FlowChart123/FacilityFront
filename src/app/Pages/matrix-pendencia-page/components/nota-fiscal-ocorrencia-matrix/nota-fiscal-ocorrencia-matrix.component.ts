import { formatDate } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NotaFiscalOcorrenciaImagensComponent } from '../nota-fiscal-ocorrencia-imagens/nota-fiscal-ocorrencia-imagens.component';

@Component({
  selector: 'app-nota-fiscal-ocorrencia-matrix',
  templateUrl: './nota-fiscal-ocorrencia-matrix.component.html',
  styleUrls: ['./nota-fiscal-ocorrencia-matrix.component.sass']
})
export class NotaFiscalOcorrenciaMatrixComponent implements OnInit {
  @ViewChild("imagens") imagens: NotaFiscalOcorrenciaImagensComponent;

  // _data;
  // @Input() Indice;
  
  // @Input() set data(vr){
  //   vr.data= vr.data ? formatDate(vr.data,'yyyy-MM-dd', 'en'):null;
  //   this._data=vr;
  // }

  // get data(){
  //   return this._data;
  // }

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
