import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { UsuarioService } from 'src/app/Business/DataServices/UsuarioService';



@Component({
  selector: 'app-usuarios-operacao-list',
  templateUrl: './usuarios-operacao-list.component.html',
  providers: [UsuarioService, AuthService]
  
})
export class UsuariosOperacaoListComponent extends DatagridComponent  {  


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(
    private _supService: UsuarioService,
    private authService : AuthService
    ) {
    super();    
    super.records$.subscribe(p=>{          
      this.data=p;
    })        
    this.defaultSortField="id";
  }
  

  _search(): Observable<any> {    
    return  this._supService.PageOperacao(this._getSearchModel());
    this._search$.next();   
    
  }
 
  _edit(l)
  {    
    // this._supService.AddRole('62f189b8-0e2b-45bb-b4db-1623964a50bb','admin').subscribe(px=>{

    // });

  //  this._supService.RemoveRole('62f189b8-0e2b-45bb-b4db-1623964a50bb','admin').subscribe(px=>{

  //   });

    this._supService.ListarRoles('62f189b8-0e2b-45bb-b4db-1623964a50bb').subscribe(px=>{
      
    });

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

