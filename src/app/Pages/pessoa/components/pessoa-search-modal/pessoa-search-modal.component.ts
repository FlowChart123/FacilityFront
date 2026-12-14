import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';
import { Observable } from 'rxjs'; 
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';

@Component({
  selector: 'app-pessoa-search-modal',
  templateUrl: './pessoa-search-modal.component.html',
  styleUrls: ['./pessoa-search-modal.component.sass']
})
export class PessoaSearchModalComponent extends DatagridComponent implements OnInit {

  @Input() Nome;
  @Input() Title="Pesquisar pessoa";
  @Output() OnNewRecord = new EventEmitter<any>();

  _search(): Observable<any> {           
   return  this._supService.Page(this._getSearchModel());          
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
  @Output() idChange = new EventEmitter<any>();
  @Output() OnSelecionChange=new EventEmitter<any>();

  constructor(private modalService: NgbModal,
    private detector: ChangeDetectorRef,  private _supService: PessoaService,
    private trasTnt: TransportadorTntService
  ) {
      super();    
      super.records$.subscribe(p=>{                              
        this.data=p;        
      })        
       this.defaultSortField="Id";
     }

  ngOnInit(): void {
    this.AvoidInitialize=true;
  }

  open() {    
    this.Initialize();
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
  DoNewRecord()
  {
    this.OnNewRecord.emit(null);
  }
  
}
