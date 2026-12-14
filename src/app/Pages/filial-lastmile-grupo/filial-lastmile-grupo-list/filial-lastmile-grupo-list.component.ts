import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { FilialLastmileGrupoService } from 'src/app/Business/DataServices/FilialLastmileGrupoService';




@Component({
  selector: 'app-filial-lastmile-grupo-list',
  templateUrl: './filial-lastmile-grupo-list.component.html',
  providers: [FilialLastmileGrupoService]
  
})
export class FilialLastmileGrupoListComponent extends DatagridComponent  {  


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(
    private _supService: FilialLastmileGrupoService
    ) {
    super();    
    this.defaultSortField="nome";
    super.records$.subscribe(p=>{ 
      console.log(p);       
      this.data=p;
    })        
    
  }
  

  _search(): Observable<any> {    
    return  this._supService.Page(this._getSearchModel());
    this._search$.next();   
  }
 
  _edit(l)
  {
    this.OnEdit.emit(l);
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

}

