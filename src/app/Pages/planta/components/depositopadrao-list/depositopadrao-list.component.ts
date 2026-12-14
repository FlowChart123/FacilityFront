import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { PlantaDepositoFormComponent } from '../plantadeposito-form/plantadeposito-form.component';
import { PlantaDepositoPadraoService } from 'src/app/Business/DataServices/PlantaDepositoPadraoService.';
import { DepositoPadraoFormComponent } from '../depositopadrao-form/depositopadrao-form.component';
declare var ShowOverlay: any;
declare var HideOverlay: any;


@Component({
  selector: 'app-depositopadrao-list',
  templateUrl: './depositopadrao-list.component.html',
  providers: [PlantaDepositoPadraoService]

})
export class DepositoPadraoListComponent extends DatagridComponent {


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;
  @ViewChild('datadepositoForm') datadepositoForm: PlantaDepositoFormComponent;  
  @ViewChild('depositopadraoForm') depositopadraoForm: DepositoPadraoFormComponent;  
  

 @Input() ParentId:any;

  @Output() OnReady = new EventEmitter<any>();

  constructor(
    private _supService: PlantaDepositoPadraoService
  ) {
    super();
    super.records$.subscribe(p => {            
      this.data = p;
    })
    this.defaultSortField = "inicioRua";
  }


  _search(): Observable<any> {            
    return this._supService.Page(this._getSearchModel(), this.ParentId);
    this._search$.next();
  }

  _edit(l) {    
    this.depositopadraoForm.open(l);    
  }

  _remove(obj) {
    this.deleteId=obj.id;    
    console.log(obj);
    this.deleteModal.open();
  }

  GetNomeLado(e)
  {
    if (e=='E' || e=='e'){
      return "Esquerdo";
    }
    else return "Direito";
  }
  
  
  ReturnTypeAdd(){
      if (this.data.length==0)  {
        return "ED";
      }
      else if (this.data.length==1) {
        if (this.data[0].lado=='E')
          return "D";
        else return "E";
      }
      else if (this.data.length==2)
      {
        return null;
      }
      else return null;
  }


  deleteId=null;
  ConfirmDelete() {     
    console.log(this.deleteId);  
    this._supService.Delete(this.deleteId).subscribe(p => {
      this.refresh();
    })
  }

  EditDeposito=false;
  

  AdicionarDeposito()
  {
    this.depositopadraoForm.open(null);    
  }

  
  AdicionarPadrao(lado)
  {    
    this.depositopadraoForm.open(null,lado, this.ParentId);
  }


  FormCallBack(evt)
  {
    this.EditDeposito=false;
    this._search$.next();
  }

  StartForm(ev)
  {
    var xtn = ev as DepositoPadraoFormComponent;
    xtn.OnUpdated.subscribe(px=>{      
      this._search$.next();
    })
  }

  GerarPosicoes(item)
  {
    ShowOverlay();
    this._supService.GerarPadrao(item).subscribe(px=>{
      this.OnReady.emit(null);
    });
        
  }

  ExcluirPadrao(item)
  {

    this._supService.ExcluirPadrao(item).subscribe(px=>{
      this.OnReady.emit(null);
    });        
  }
  
  ExcluirPosicoes()
  {
    ShowOverlay();
    this._supService.ExcluirPosicoes(this.ParentId).subscribe(px=>{
      this.OnReady.emit(null);
    });
  }
}

