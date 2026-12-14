import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { ProdutoEmbalagensTntModalComponent } from '../produto-embalagens-tnt-modal/produto-embalagens-tnt-modalcomponent';
import { ProdutoEmbalagensTntService } from 'src/app/Business/DataServices/ProdutoEmbalagensTntService';



@Component({
  selector: 'app-produto-embalagens-tnt-list',
  templateUrl: './produto-embalagens-tnt-list.component.html',
})
export class ProdutoEmbalagensTntListComponent implements OnInit {

  constructor(private service: ProdutoEmbalagensTntService) { }
  @ViewChild("formModal") formModal: ProdutoEmbalagensTntModalComponent;

  _parentid;

  data = [];
  @Input() produtoId;

  @Input() set parentId(vr) {

    this._parentid = vr;
    if (vr) {
      this.LoadData(vr);
    }
  }
  get parentId() {
    return this._parentid;
  }
  ResetList() {    
      this.service.ResetList(this.produtoId,this.parentId).subscribe(px=>{
        this.data=px;
        
      })
  }
  ngOnInit(): void {

  }

  LoadData(id) {
    this.service.List(id).subscribe(px => {
      this.data = px;
    })
  }

  Edit(item) {
    item.transportadorContaId = this.parentId;
    this.formModal.open(item, this.parentId);
  }
  NewItem() {
    let item = {
      produtoId: this.parentId
    }
    this.formModal.open(item, this.parentId);
  }

  Delete(item) {
    var c =[item.id];
    this.service.Delete(c).subscribe(px => {
      this.Reload(null);
    });
  }

  Reload(ev) {
    this.LoadData(this.parentId);
  }
}