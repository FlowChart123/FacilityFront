import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { formatNumber } from '@angular/common';
import { Inject, LOCALE_ID } from '@angular/core';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';

@Component({
  selector: 'app-grid-doc-filiais-destino',
  templateUrl: './grid-doc-filiais-destino.component.html',
  styleUrls: ['./grid-doc-filiais-destino.component.sass']
})
export class GridDocFiliaisDestinoComponent implements OnInit {

  @Output() OnSelect = new EventEmitter<any>();

  constructor(@Inject(LOCALE_ID) public locale: string) { }

  @Input() data: any[];
  checkAll = false;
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

  
  splitContent(d)
  {

    if (d) {
      return (d.substring(0,22));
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

}
