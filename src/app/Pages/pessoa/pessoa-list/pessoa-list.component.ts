import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Pager } from 'src/app/Business/Models/pager';
import { SearchResultGrid } from 'src/app/Business/Models/search-result-grid';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';



@Component({
  selector: 'app-pessoa-list',
  templateUrl: './pessoa-list.component.html',
  styleUrls: ['./pessoa-list.component.sass'],
  providers: [PessoaService]
  
})
export class PessoaListComponent extends DatagridComponent  {  


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(
    private _supService: PessoaService
    ) {
    super();    
    super.records$.subscribe(p=>{           
      this.data=p;
    })        
  }
  

  _search(): Observable<any> {    
    return  this._supService.Page(this._getSearchModel());
    this._search$.next();   
  }
 PocessarNome(nom){
  return nom.substring(0,50);
 }
  ProcessarEndereco(obj)
  {
    if (obj.length>0)
    {
      let end=obj[0].endereco;
      let str=end.tipo + ' ' + end.logradouro + ', ' + end.numero + ' ' + end.complemento + ', ' + end.nomeBairro + ' ' + end.nomeMunicipio + ', ' + end.uf + ' - ' + end.cep;
      return str.substring(0,45);
    }
    else return "---";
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

