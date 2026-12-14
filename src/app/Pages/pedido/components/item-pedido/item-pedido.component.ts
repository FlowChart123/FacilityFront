import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DocumentoItemService } from 'src/app/Business/DataServices/DocumentoItemService';
import { ProdutoTntService } from 'src/app/Business/DataServices/ProdutoTntService';
import { ProdutoTntSearchModalPlusComponent } from 'src/app/Pages/produto-tnt/components/produto-tnt-search-modal-plus/produto-tnt-search-modal-plus.component';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { DocExtraDataComponent } from '../doc-extra-data/doc-extra-data.component';
import { ProdutoService } from 'src/app/Business/DataServices/ProdutoService';
import { debounceTime, delay, delayWhen, switchMap, tap } from "rxjs/operators";

@Component({
  selector: 'app-item-pedido',
  templateUrl: './item-pedido.component.html',
})
export class ItemPedidoComponent implements OnInit, AfterViewInit {

  @ViewChild("searchProdutoTnt") searchProdutoTnt: ProdutoTntSearchModalPlusComponent;
  @ViewChild("seletorCB") seletorCB: SeletorDropdownComponent;
  @ViewChild("extra") extraModal: DocExtraDataComponent;
  @Output() OnChanges = new EventEmitter<any>();
  @Output() OnDelete = new EventEmitter<any>();
  @Output() OnUpdateOnly = new EventEmitter<any>();
  @Input() ParentModel;  
  @Input() Adding=false;  
  
  constructor(
    private produtoTntSerice: ProdutoTntService,
    private produtoService: ProdutoService,
    private fb: FormBuilder,
    private service: DocumentoItemService
  ) { }


  _model;

  @Input() set model(value) {
    this._model = value;    console.log(value);
    this.createForm();
  }
  get model() {
    return this._model;
  }
  form: FormGroup;


  GetValues() {
    return this.form.value;
  }
  IsValid() {
    return this.form.valid;
  }
  ngOnInit(): void {

  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          produtoId: [this.model.produtoId, [Validators.required]],
          codigoBarraId: [this.model.codigoBarraId],
          documentoId: [this.model.documentoId],
          descricao: [this.model.descricao, [Validators.required]],
          quantidade: [this.model.quantidade],
          qCom: [this.model.qCom ? this.model.qCom : 0],
          cProd: [this.model.cProd, [Validators.required]],
          cEan: [this.model.cEan ? this.model.cEan : ''],
          lote: [this.model.lote ? this.model.lote : ''],
          uCom: [this.model.uCom ? this.model.uCom : ''],
          vUnCom: [this.model.vUnCom ? this.model.vUnCom : 0],
          vProd: [this.model.vProd ? this.model.vProd : 0],
          cEantrib: [this.model.cEantrib ? this.model.cEantrib : ''],
          ncm: [this.model.ncm ? this.model.ncm : ''],
          uTrib: [this.model.uTrib ? this.model.uTrib : ''],
          qTrib: [this.model.qTrib ? this.model.qTrib : 0],
          vUnTrib: [this.model.vUnTrib ? this.model.vUnTrib : 0],
          cfop: [this.model.cfop ? this.model.cfop : ''],
          nItem: [this.model.nItem ? this.model.nItem : 0],
          xPed: [this.model.xPed ? this.model.xPed : ''],
        }
      )

    this.form.valueChanges.pipe(debounceTime(1000)).subscribe(
      result => {
        var q = parseFloat(this.form.controls['qCom'].value);
        var vr = parseFloat(this.form.controls['vUnCom'].value);        
        this.model.vProd= q*vr;        
        //this.OnChanges.emit(result);
        if (result.od!='00000000-0000-0000-0000-000000000000')
        {          
          this.OnUpdateOnly.emit(result); 
        }

      }
    );
    this.SetEmbalagens(this.model.produtoId);
  }

  delete() {
    this.OnDelete.emit(this.model);
  }

  ModalSelected(obj, who) {
    //dbo
    let id='';
    if (obj.produtoDboId) {
      this.form.controls['produtoId'].setValue(obj.produtoDboId);
      this.form.controls['descricao'].setValue(obj.descricao);
      this.form.controls['cProd'].setValue(obj.codigo);
      id=obj.produtoDboId;
    }
    else {
      this.form.controls['produtoId'].setValue(obj.id);
      this.form.controls['descricao'].setValue(obj.descricao);
      this.form.controls['cProd'].setValue(obj.codigo);
      id=obj.id;
    }

    //tnt
    // this.form.controls['produtoId'].setValue(obj.produto.id);
    // this.form.controls['descricao'].setValue(obj.produto.descricao);
    // this.form.controls['cProd'].setValue(obj.produto.codigo);
    this.produtoService.Load(id).subscribe(px => {
      let tmp = [];

      px['embalagensCodigo'].map(p => {        
        tmp.push({ id: p.codigoBarraId, caption: (p.embalagem != null ? p.embalagem : 'UN') + ' ' + p.codigoBarra + ' - ' + p.peso });
      })
      this.seletorCB.SetItems(tmp);
      if (tmp.length > 0) {
        this.seletorCB.SetValue(tmp[0].id);
      }
    });
  }

  ngAfterViewInit(): void {

  }
  ChangeEmbalagem(ev) {
    this.form.controls['codigoBarraId'].setValue(ev.id);
  }
  OpenSearchTProdutoTnt() {
    //this.searchProdutoTnt.produtoID = 'DCFC40BF-CE44-41D8-B8A6-02861A0A239F';
    this.searchProdutoTnt.produtoID = this.form.controls['produtoId'].value;

    let codigo = this.getCodigoCliente();    
    if (codigo=='') return;
    
    this.searchProdutoTnt.open(codigo);
  }


  getCodigoCliente() {
    let codigo = '';
    if (this.ParentModel.codificacaoItemId == 1) //remetente
    {
      codigo = this.ParentModel.remetenteId;
    }
    else if (this.ParentModel.codificacaoItemId == 2) { //destinatario
      codigo = this.ParentModel.destinatarioId;
    }
    else{
      alert('Você deve selecionar o tipo de codificação!')     
    }
    return codigo;
  }




  LoadByCodigo() {
    let cdg = this.form.controls['cProd'].value;
    if (!cdg || cdg == '') return;
    this.produtoService.LoadCodigo(cdg).subscribe(p => {
      if (p != null) {
        this.form.controls['produtoId'].setValue(p.id);
        this.form.controls['descricao'].setValue(p.descricao);
      }
      else {
        this.searchProdutoTnt.produtoID = null;
        let codigo = this.getCodigoCliente();
        this.searchProdutoTnt.open(codigo);
      }
    })
  }

  ShowExtra() {
    this.extraModal.Open(this.model);
  }
  ConfirmExtra(data) {
    this.form.controls["cEantrib"].setValue(data.cEantrib)
    this.form.controls["cEan"].setValue(data.cEan)
    this.form.controls["uTrib"].setValue(data.uTrib)
    this.form.controls["qTrib"].setValue(data.qTrib)
    this.form.controls["ncm"].setValue(data.ncm)
    this.form.controls["lote"].setValue(data.lote)
    this.form.controls["cfop"].setValue(data.cfop)
    this.form.controls["xPed"].setValue(data.xPed)
    this.form.controls["nItem"].setValue(data.nItem)
    this.model.cEANTrib = data.cEANTrib;
    this.model.uTrib = data.uTrib;
    this.model.qTrib = data.qTrib;
    this.model.ncm = data.ncm;
    this.model.cEan = data.cEan;
    this.model.lote = data.lote;
    
    this.model.cfop = data.cfop;
    this.model.xPed = data.xPed;
    this.model.nItem = data.nItem;
    this.OnUpdateOnly.emit(this.form.value);
  }

  SetEmbalagens(produtoId) {
    if (!produtoId) return;
    this.produtoService.Load(produtoId).subscribe(px => {
      let tmp = [];
      px['embalagensCodigo'].map(p => {        
        tmp.push({ id: p.codigoBarraId, caption: (p.embalagem != null ? p.embalagem : 'UN') + ' ' + p.codigoBarra + ' - ' + p.peso });
      })
      this.seletorCB.SetItems(tmp);
      // if (tmp.length > 0) {
      //   this.seletorCB.SetValue(tmp[0].id);
      // }
      if (this.model) {
        if (this.model.codigoBarraId) {
          this.seletorCB.SetValue(this.model.codigoBarraId);
        }
      }
    });
  }

  ResetEmb(){
    try {      
      this.seletorCB.SetValue(this.model.codigoBarraId);      
    }
    catch(e){}
  }
}
