import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { FilialLastmileGrupoItemService } from 'src/app/Business/DataServices/FilialLastmileGrupoItemService';
import { FilialLastmileGrupoItemFormComponent } from '../filial-lastmile-grupo-item-form/filial-lastmile-grupo-item-form.component';




@Component({
  selector: 'app-filial-lastmile-grupo-item-list',
  templateUrl: './filial-lastmile-grupo-item-list.component.html',
  providers: [FilialLastmileGrupoItemService]
  
})
export class FilialLastmileGrupoItemListComponent extends DatagridComponent  {  

  @Input() ParentId;
  editMode=false;

  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;
  @ViewChild('formitem') formitem: FilialLastmileGrupoItemFormComponent;

  constructor(
    private _supService: FilialLastmileGrupoItemService
    ) {
    super();    
    this.defaultSortField="id";
    super.records$.subscribe(p=>{ 
      console.log(p);       
      this.data=p;
    })        
    
  }
  

  _search(): Observable<any> {    
    return  this._supService.PageRaw(this._getSearchModel(), this.ParentId);
    this._search$.next();   
  }
 
  _edit(l)
  {    
    this.editMode=true;
    this.formitem.Initialize(l);
  }

  _remove(obj)
  {  
    this.deleteModal.open();     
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

  AddItem()
  {    
      this.editMode=true;
      this.formitem.Initialize(null);
  }

  Back()
  {
    this.editMode=false;
  }
}

