import { Component, Input, OnInit, QueryList, ViewChildren } from '@angular/core';
import { DocumentoItemService } from 'src/app/Business/DataServices/DocumentoItemService';
import { ItemPedidoComponent } from '../item-pedido/item-pedido.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

@Component({
  selector: 'app-list-items-pedido',
  templateUrl: './list-items-pedido.component.html',
})
export class ListItemsPedidoComponent implements OnInit {

  constructor(private service: DocumentoItemService,
    private notifier: NotificationService
  ) { }

  data = [];
  cloneData = [];
  Adding=false;
  @Input() ParentModel;

  @ViewChildren(ItemPedidoComponent) itemsProd!: QueryList<ItemPedidoComponent>;

  _parent;
  isChanges = false;
  @Input() set parentId(vr) {
    this._parent = vr;
  }
  get parentId() {
    return this._parent;
  }

  ngOnInit(): void {

  }

  HasChanges(ev) {
    this.isChanges = true;
  }

  _index = 0;
  totalItems = 0;
  totalQtd = 0;
  Initialize(docid) {    
    this.parentId = docid;
    this.service.List(docid).subscribe(px => {
      this.totalItems = px.total;
      this.totalQtd = px.totalQtd;
      px.items.map(p => {
        this._index++;
        if (p.produto) {
          p.descricao = p.produto.descricao;
        }
        p.adding = false;
        p.index = this._index;
      });
      this.data = px.items;
      Object.assign(this.cloneData, this.data.filter(p=>{return p.id!='00000000-0000-0000-0000-000000000000'}));
    });
  }

  reset() {
    this.GuidsToDelete = [];
    this.data = this.cloneData;
    this.itemsProd.map(ip => {
      ip.ResetEmb();
    });
  }
  getNew() {
    this._index++;
    return {
      id: '00000000-0000-0000-0000-000000000000',
      codigoBarraId: null,
      documentoId: this.parentId,
      produtoId: '',
      descricao: '',
      quantidade: 0,
      cProd: '',
      cEan: 0,
      lote: null,
      uCom: 0,
      vUnCom: 0,
      vProd: 0,
      cEANTrib: '',
      NCM: 0,
      uTrib: '',
      qTrib: '',
      vUnTrib: 0,
      adding: true,
      index: this._index
    };
  }
  add() {
    this.Adding=true;
    let invalid = false;
    this.itemsProd.map(px => {
      if (px.IsValid() == false) {
        this.notifier.openToast('Corrija os itens inválidos antes de inserir outro!', "Validação!", "warning");
        invalid = true;
        return;
      }
    })
    if (invalid == false)
      this.data.push(this.getNew());

  }

  GuidsToDelete = [];


  OnDelete(item) {   
    // let cont = 0;
    // let ind = 0;
    // this.data.map(x => {
    //   cont++;
    //   if (x.index == item.index) {
    //     ind = cont;
    //     if (item.id != '00000000-0000-0000-0000-000000000000') {
    //       this.GuidsToDelete.push(item.id);
    //     }
    //   }
    // });
    // this.data.splice(ind - 1, 1);
    // this.isChanges = true;
    this.service.Delete(item.id.toString()).subscribe(px => {      
      this.notifier.openToast('Registro excluído!', "Excluído!", "success");
    })
  }

  UpdateOnly(ev) {
    if (ev.id != '00000000-0000-0000-0000-000000000000') {
      this.service.Update(ev).subscribe(px => {
        this.notifier.openToast('Registro atualizado!', "Atuaizado!", "success");
      })
    }
  }
  SaveChanges() {
    let invalid = false;
    let o = [];
    this.itemsProd.map(px => {
      if (px.IsValid() == false) {
        this.notifier.openToast('Algum item não está completo!', "Validação!", "warning");
        invalid = true;
        return;
      }
      else {
        o.push(px.GetValues());
      }
    })
    if (invalid == false) {
      this.service.InsertOrUpdate(o, this.GuidsToDelete).subscribe(px => {
        this.notifier.openToast('Ítens de produto atualizados!', "Validação!", "success");
        this.Adding=false;
        this.Initialize(this.parentId);
      })
    }
  }

  CancelAdding(){
    this.Adding=false;
    this.data= this.data.filter(p=>{return p.id!='00000000-0000-0000-0000-000000000000'});
  }
}
