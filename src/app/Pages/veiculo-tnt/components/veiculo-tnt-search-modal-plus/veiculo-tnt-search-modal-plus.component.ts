import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { VeiculoTntService } from 'src/app/Business/DataServices/VeiculoTntService';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';

@Component({
  selector: 'app-veiculo-tnt-search-modal-plus',
  templateUrl: './veiculo-tnt-search-modal-plus.component.html',
  styleUrls: ['./veiculo-tnt-search-modal-plus.component.css']
})
export class VeiculoTntSearchModalPlusComponent extends DatagridComponent implements OnInit {

  @Input() Nome;  
  @Input() veiculoId;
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
    private detector: ChangeDetectorRef, private _supService: VeiculoTntService) {
    super();
    super.records$.subscribe(p => {      
      console.log(p);
      this.data = p;
    })
    this.defaultSortField = "Id";
  }

  ngOnInit(): void {
  }

  Edit(item) {
    if (item.id != null) {
      this.dataForm.Initialize(item.id);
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
    this.id = item.id;
    this.OnSelecionChange.emit(item);
    this.modal.close();
  }
  DoNewRecord() {
    this.OnNewRecord.emit(null);
  }


  selectTab(ev) {
    this.tab = ev + 1;
  }

  CallBack(evt) {    
    if (evt != null)
      this.Confirm(evt);
  }


  InitFormData(Ev) {
    console.log(Ev);
    this.dataForm = Ev;    
    if (this.veiculoId != null) {
      Ev.Initialize(this.veiculoId);
    }
    else
      Ev.Initialize(null);
  }

  Add() {
    this.dataForm.Initialize(null);
    this.tab = 2;
  }

  FindPlaca(vr){
    this.searchTerm=vr;
  }

  GetCode(p) {
    let c = '';
    if (p) {
      if (p.produtoEmbalagems != null) {
        if (p.produtoEmbalagems.length > 0) {
          p.produtoEmbalagems.map(h => {
            c += '[' + h.codigoBarra.codigoBarras + "] ";
          })
        }
      }
    }
    return c;
  }
}
