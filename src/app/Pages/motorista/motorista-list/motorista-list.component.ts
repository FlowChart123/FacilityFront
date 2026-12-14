import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';




@Component({
  selector: 'app-motorista-list',
  templateUrl: './motorista-list.component.html',
  styleUrls: ['./motorista-list.component.sass'],
  providers: [MotoristaService]
  
})
export class MotoristaListComponent extends DatagridComponent  {  


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(
    private _supService: MotoristaService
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

}

