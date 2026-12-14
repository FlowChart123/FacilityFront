import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { TarefaTntService } from 'src/app/Business/DataServices/TarefaTntService';
import { TarefaHistoricoService } from 'src/app/Business/DataServices/TarefaHistoricoService';
import { TarefaHistoricoFormComponent } from '../tarefa-historico-form/tarefa-historico-form.component';



@Component({
  selector: 'app-tarefa-historico-list',
  templateUrl: './tarefa-historico-list.component.html',  
  providers: [TarefaTntService]
  
})
export class TarefaHistoricoListComponent extends DatagridComponent  {  

  @Input() ParentId;
  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;
  @ViewChild('form') form: TarefaHistoricoFormComponent;
  editmode=false;
  constructor(
    private _supService: TarefaHistoricoService
    ) {
    super();    
    this.AvoidInitialize=true;
    super.records$.subscribe(p=>{          
      this.data=p;
    })        
    this.defaultSortField="id";
  }
  

  _search(): Observable<any> {       
    return  this._supService.Page(this._getSearchModel(), this.ParentId);
    this._search$.next();   
  }
 
  _edit(l)
  {
    this.form.model=l;
    this.form.ParentId=this.ParentId;
    this.form.Initialize();
    this.editmode=true;
  }
  FormCallback()
  {
    this.editmode=false;
    this._RefreshData();
  }

  _remove(obj)
  {  
    this.deleteModal.open();     
  }
  Insert()
  {
    this.form.model=null;
    this.form.ParentId=this.ParentId;
    this.form.Initialize();
    this.editmode=true;
  }
  ConfirmDelete()
  {    
     let selecionados = this.data.filter(p=>{
        return p._selected==true;
      });
      
      let ids=[];
      selecionados.forEach(p=>{
        ids.push(p.id);
      });      
      this._supService.Delete(ids).subscribe(p=>{        
        this.refresh();
      })
  }

}

