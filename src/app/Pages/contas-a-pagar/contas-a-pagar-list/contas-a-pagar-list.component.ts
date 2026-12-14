import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { TituloTntService } from 'src/app/Business/DataServices/TituloTntService';



@Component({
  selector: 'app-contas-a-pagar-list',
  templateUrl: './contas-a-pagar-list.component.html',
  providers: [TituloTntService]
  
})
export class ContasAPagarListComponent extends DatagridComponent  {  


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(
    private _supService: TituloTntService
    ) {
    super();    
    super.records$.subscribe(p=>{        
      this.data=p;
    })        
    this.defaultSortField="emissao";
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

