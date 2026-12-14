import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { TransCCModalComponent } from '../transportaor-cc-items-form=modal/trans-cc-modal.component';
import { TransportadorContaCorrenteService } from 'src/app/Business/DataServices/TrnasportadorContaCorrenteService';

@Component({
  selector: 'app-transportador-cc-items',
  templateUrl: './transportador-cc-items.component.html',  
})
export class TransportadorCcItemsComponent implements OnInit {

  @Output() OnSaldo = new EventEmitter<any>();

  constructor(private service: TransportadorContaCorrenteService) { }
  @ViewChild("ccmodal") ccmodal: TransCCModalComponent;
  _parentId;

  data = [];

  @Input() transportadorId;
  @Input() set parentId(vr) {
    this._parentId = vr;
    if (vr) {
      this.LoadData(vr);
    }
  }
  get parentId() {
    return this._parentId;
  }

  ngOnInit(): void {

  }

  LoadData(id) {
    this.service.ListByConta(id).subscribe(px => {
      this.data = px;
      let saldo=0;
      this.data.map(p=>{
        saldo=p.saldo;
      });
      this.OnSaldo.emit(saldo);
    })
  }

  public sortDesc(): any[] {
    return this.data.sort((a, b) => a.ordem - b.ordem);
  }

  public sortAsc(): any[] {
    return this.data.sort((a, b) => b.ordem - a.ordem);
  }

  Edit(item) {    
    item.transportadorContaId = this.parentId
    item.transportadorId = this.transportadorId,
    console.log(item);
    this.ccmodal.open(item);
  }
  
  NewItem() {      
    let item = {
      transportadorId: this.transportadorId,
      transportadorContaId: this.parentId
    }    
    this.ccmodal.open(item);
  }

  Reload() {    
    this.LoadData(this.parentId);
  }
}
