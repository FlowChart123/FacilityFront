import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { PlantaDepositoService } from 'src/app/Business/DataServices/PlantaDepositoService';
import { PlantaDepositoFormComponent } from '../plantadeposito-form/plantadeposito-form.component';




@Component({
  selector: 'app-plantadeposito-list',
  templateUrl: './plantadeposito-list.component.html',
  providers: [PlantaDepositoService]

})
export class PlantaDepositoListComponent extends DatagridComponent {


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;
  @ViewChild('datadepositoForm') datadepositoForm: PlantaDepositoFormComponent;  


  _ParentId: any;  
  initialized=false;
  public set ParentId(ev){
    this._ParentId=ev;       
    if (this.initialized==false)
    {
      this.Initialize();
    }
    this._search$.next();
  }

  public get ParentId():any{
    return this._ParentId;
  }


  constructor(
    private _supService: PlantaDepositoService
  ) {
    super();
    super.records$.subscribe(p => {            
      this.data = p;
    })
    this.defaultSortField = "descricao";
    this.AvoidInitialize=true;
  }


  _search(): Observable<any> {
    
    return this._supService.Page(this._getSearchModel(), this.ParentId);
    this._search$.next();
  }

  _edit(l) {    
    this.datadepositoForm.model=l; //{id:l.id};
    this.EditDeposito=true;
    this.datadepositoForm.Initialize();    
  }

  _remove(obj) {
    this.deleteModal.open();
  }

  ConfirmDelete() {
    let selecionados = this.data.filter(p => {
      return p._selected == true;
    });

    let ids = [];
    selecionados.forEach(p => {
      ids.push(p.id);
    });
    this._supService.Delete(ids).subscribe(p => {
      this.refresh();
    })
  }

  EditDeposito=false;
  

  AdicionarDeposito()
  {
    this.datadepositoForm.model=null;
    this.EditDeposito=true;
    this.datadepositoForm.Initialize();    
  }

  FormCallBack(evt)
  {
    this.EditDeposito=false;
    this._search$.next();
  }

}

