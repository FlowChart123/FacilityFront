import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';
import { Observable } from 'rxjs';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { PessoaFormComponent } from '../../pessoa-form/pessoa-form.component';

@Component({
  selector: 'app-pessoa-search-modal-plus',
  templateUrl: './pessoa-search-modal-plus.component.html',
  styleUrls: ['./pessoa-search-modal-plus.css'],
})
export class PessoaSearchModalPlusComponent extends DatagridComponent implements OnInit {

  @Input() Nome;
  @Input() Title = "Pesquisar pessoa 2";
  @Output() OnNewRecord = new EventEmitter<any>();
  @Input() modoPessoaOpen;
  @Input() pessoaId;
  @Input() tipoBusca: 'todos' | 'fornecedores' | 'transportadores' = 'todos'; // Tipo de busca: todos, fornecedores ou transportadores
  dataForm: any;
  tab = 1;


  _search(): Observable<any> {
    // Usar método específico baseado no tipo de busca
    if (this.tipoBusca === 'fornecedores') {
      return this._supService.PageFornecedores(this._getSearchModel());
    } else if (this.tipoBusca === 'transportadores') {
      // Se houver método para transportadores, usar aqui
      return this._supService.Page(this._getSearchModel());
    } else {
      // Busca padrão - todas as pessoas
      return this._supService.Page(this._getSearchModel());
    }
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
    private detector: ChangeDetectorRef, private _supService: PessoaService,
    private trasTnt: TransportadorTntService
  ) {
    super();
    super.records$.subscribe(p => {
      this.data = p;
    })
    this.defaultSortField = "Id";
  }

  ngOnInit(): void {
    this.AvoidInitialize = true;
  }

  open() {
    this.Initialize();
    this._search$.next();
    this.modal = this.modalService.open(this.content, {
      // size: 'lg',
      // windowClass: 'modal-primary modal-large'
    });
  }

  close() {
    this.modal.close();
  }

  Confirm(item) {
    this.id = item.id;
    this.idChange.emit(this.id);     //atualiza o id relacionado no campo, mas se quiser pode utilizar o metodo abaixo
    this.OnSelecionChange.emit(item);
    this.Nome = item.nome;
    this.modal.close();
  }
  DoNewRecord() {
    this.OnNewRecord.emit(null);
  }


  Edit(item) {
    if (this.modoPessoaOpen != "motorista") {
      if (item.id != null) {
        this.dataForm.Initialize(item.id);
      }
      else
        this.dataForm.Initialize(null);
    }
    this.tab = 2;
  }

  CallBack(evt) {
    this.Confirm(evt);
  }


  InitFormData(Ev) {
    this.dataForm = Ev;
    if (this.modoPessoaOpen != "motorista") {
      if (this.pessoaId != null) {
        Ev.Initialize(this.pessoaId);
      }
      else
        Ev.Initialize(null);
    }
  }

  Add() {
    this.dataForm.Initialize(null);
    this.tab = 2;
  }
  selectTab(ev) {
    this.tab = ev + 1;
  }

  FindData(vr){
    this.searchTerm=vr;
  }
}
