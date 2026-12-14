import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { formatNumber } from '@angular/common';
import { Inject, LOCALE_ID } from '@angular/core';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { InputSelectsRoutingModule } from 'src/app/DemoPages/Forms/Widgets/input-selects/input-selects-routing.module';
import { IRoteirizacaoDetalhe } from 'src/app/Business/Interfaces/IRoteirizacaoDetalhes';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
@Component({
  selector: 'app-grid-document-details',
  templateUrl: './grid-document-details.component.html',
  styleUrls: ['./grid-document-details.component.sass'],
})
export class GridDocumentDetailsComponent implements OnInit, IRoteirizacaoDetalhe {
  @Output() OnSelect = new EventEmitter<any>();

  constructor(@Inject(LOCALE_ID) public locale: string) { }
  UnsetDestinatarios(id: any) {
    alert(id);
  }

  @Input() data: any[];
  @Input() checkAll = false;
  ngOnInit(): void {

  }


  NumberFmt(d) {
    let data = '0';
    try {
      data = formatNumber(d, this.locale,
        '0.1-2');
    }
    catch (e) {

    }
    return data;
  }

  SelectAll() {
    this.data.map(p => {
      p.selected = this.checkAll;
    })    
    this.OnSelectDoc();
  }


  splitContent(d) {

    if (d) {
      return (d.substring(0, 22));
    }
    else
      return "";
  }

  OnSelectDoc() {

    let filtro = this.data.filter(p => {
      return p.selected == true;
    })

    if (filtro.length == this.data.length) {
      this.checkAll = true;
    } else  this.checkAll = false;
   
    
    this.OnSelect.emit(null);
  }

  PreviewDetalhesNota(nota){
    EventEmitterService.get("DetalhesNota").emit(nota);
  }

  Reset() {
    this.checkAll = false;
    this.data.map(px => {
      px.selected = false;
    })
  }
}
