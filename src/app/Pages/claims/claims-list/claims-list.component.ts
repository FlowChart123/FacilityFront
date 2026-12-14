import { Component, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { ClaimService } from 'src/app/Business/DataServices/ClaimsService';
import { UsuarioService } from 'src/app/Business/DataServices/UsuarioService';

@Component({
  selector: 'app-claims-list',
  templateUrl: './claims-list.component.html',
  providers: [ClaimService, UsuarioService]
  
})
export class ClaimsListComponent extends DatagridComponent  {  


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(
    private _supService: ClaimService,
    private _user:UsuarioService
    ) {
    super();    
    super.records$.subscribe(p=>{        
      this.data=p;
    })        
    this.defaultSortField="id";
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

  AddRole()
  {
    this._user.TestRole('ad').subscribe(p=>{

    });
  }
  

}

