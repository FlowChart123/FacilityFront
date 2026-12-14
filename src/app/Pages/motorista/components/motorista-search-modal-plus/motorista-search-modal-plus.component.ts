import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';
import { Observable } from 'rxjs';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';

@Component({
  selector: 'app-motorista-search-modal-plus',
  templateUrl: './motorista-search-modal-plus.component.html',
  styleUrls: ['./motorista-search-modal-plus.component.css']
})
export class MotoristaSearchModalPlusComponent extends DatagridComponent implements OnInit {

  @Input() Nome;
  @Input() modoPessoaOpen;
  @Input() pessoaId;
  dataForm: any;

  @Output() OnNewRecord = new EventEmitter<any>();
  tab = 1;

  _search(): Observable<any> {
    return this._supService.Page(this._getSearchModel());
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
  @Input() id!: any;
  @Output() idChange = new EventEmitter<any>();
  @Output() OnSelecionChange = new EventEmitter<any>();

  constructor(private modalService: NgbModal,
    private detector: ChangeDetectorRef, private _supService: MotoristaService) {
    super();
    super.records$.subscribe(p => {
      this.data = p;
    })
    this.defaultSortField = "Id";
  }

  ngOnInit(): void {
  }

  Edit(item) {
    if (item.id != null) {
      this.dataForm.Initialize(item.pessoa.id);
    }
    else
      this.dataForm.Initialize(null);
    this.tab = 2;
  }

  open() {
    this._search$.next();
    this.modal = this.modalService.open(this.content, {
      // size: 'lg',
      //windowClass: 'modal-primary modal-large'
    });
  }

  close() {
    this.modal.close();
  }

  Select(item) {
    this.Confirm(item);
  }
  Confirm(item) {
    console.log(item);
    this.id = item.id;
    this.idChange.emit(item.id);
    let tmp = {};
    if (item.pessoa) {
      tmp = {
        id: item.id,
        nome: item.pessoa.nome,
        findId:false
      }
    }
    else {
      
      tmp = {
        id: item.id,
        nome: item.nome,
        findId:true
      }
    }
    this.OnSelecionChange.emit(tmp);    
    this.modal.close();
  }
  DoNewRecord() {
    this.OnNewRecord.emit(null);
  }


  selectTab(ev) {
    this.tab = ev + 1;
  }

  CallBack(evt) {
    this.Confirm(evt);
  }


  InitFormData(Ev) {
    this.dataForm = Ev;
    if (this.pessoaId != null) {
      Ev.Initialize(this.pessoaId);
    }
    else
      Ev.Initialize(null);

  }

  Add() {
    this.dataForm.Initialize(null);
    this.tab = 2;
  }

  
  FindData(vr){
    this.searchTerm=vr;
  }
  

}


//comentário no .ts