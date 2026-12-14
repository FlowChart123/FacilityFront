import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';
import { Observable } from 'rxjs'; 
import { ClienteService } from 'src/app/Business/DataServices/ClienteService';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';

@Component({
  selector: 'app-cliente-search-modal',
  templateUrl: './cliente-search-modal.component.html',
  styleUrls: ['./cliente-search-modal.component.sass']
})
export class ClienteSearchModalComponent extends DatagridComponent implements OnInit {

  @Input() Nome;

  _search(): Observable<any> {   
    if (this.isWms==false) { 
    return  this._supService.Page(this._getSearchModel());
    }
    else{
      return  this._supService.PageClienteWms(this._getSearchModel());
    }
    // this._search$.next();   
  }

  _edit(obj: any) {
    throw new Error('Method not implemented.');
  }

  _remove(obj: any) {
    throw new Error('Method not implemented.');
  }

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;

  private modal: NgbModalRef;
  @Input() id!:any;
  @Input() isWms=false;
  @Output() idChange = new EventEmitter<any>();
  @Output() OnSelecionChange=new EventEmitter<any>();

  constructor(private modalService: NgbModal,
    private detector: ChangeDetectorRef,  private _supService: ClienteService) {
      super();    
      super.records$.subscribe(p=>{             
        this.data=p;        
      })        
       this.defaultSortField="Id";
     }

  ngOnInit(): void {
  }

  open() {    
    this._search$.next();       
    this.modal = this.modalService.open(this.content, {
      size: 'lg',
      windowClass: 'modal-primary modal-large'
    });
  }

  close() {
    this.modal.close();
  }

  Confirm(item) {   
    this.id=item.id;
    this.idChange.emit(this.id);     //atualiza o id relacionado no campo, mas se quiser pode utilizar o metodo abaixo
    this.OnSelecionChange.emit(item);    
    this.Nome=item.nome;
    this.modal.close();
  }  
}
