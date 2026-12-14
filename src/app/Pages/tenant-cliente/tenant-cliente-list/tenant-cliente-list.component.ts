import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { FilialLastmileService } from 'src/app/Business/DataServices/FilialLastmileService';
import { TenantClienteService } from 'src/app/Business/DataServices/TenantClienteService';




@Component({
  selector: 'app-tenant-cliente-list',
  templateUrl: './tenant-cliente-list.component.html',
  providers: [FilialLastmileService]
  
})
export class TenantClienteListComponent extends DatagridComponent  {  


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(
    private _supService: TenantClienteService
    ) {
    super();    
    this.defaultSortField="NomeTenant";
    super.records$.subscribe(p=>{       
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
      // this._supService.Delete(ids).subscribe(p=>{        
      //   this.refresh();
      // })
  }

}

