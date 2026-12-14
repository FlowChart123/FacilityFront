import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { ProdutoEmbalagensService } from 'src/app/Business/DataServices/ProdutoEmbalagensService';
import { ProdutoEmbalagensModalComponent } from '../produto-embalagens-modal/produto-embalagens-modalcomponent';

@Component({
  selector: 'app-produto-embalagens-list',
  templateUrl: './produto-embalagens-list.component.html',
  styleUrls: ['./produto-embalagens-list.component.sass']
})
export class ProdutoEmbalagensListComponent implements OnInit {

  constructor(private service: ProdutoEmbalagensService) { }
  @ViewChild("formModal") formModal: ProdutoEmbalagensModalComponent;

  _parentid;

  data = [];

  @Input() set parentId(vr) {
    this._parentid = vr;
    if (vr) {
      this.LoadData(vr);
    }
  }
  get parentId() {
    return this._parentid;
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

  Delete(item){    
    this.service.Delete(item.id).subscribe(px=>{
      this.Reload(null);
    });
  }

  Reload(ev) {
    this.LoadData(this.parentId);
  }
}