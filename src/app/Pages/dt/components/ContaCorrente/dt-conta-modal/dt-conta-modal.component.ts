import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input, ViewChildren, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { MDfeService } from 'src/app/Business/DataServices/MDfeService';
import { DtService } from 'src/app/Business/DataServices/DtService';
import { DtContaCorrenteService } from 'src/app/Business/DataServices/DtContaCorrenteService';
import { formatDate } from '@angular/common';
import { DtContaService } from 'src/app/Business/DataServices/DtContaService';

@Component({
  selector: 'app-dt-conta-modal',
  templateUrl: './dt-conta-modal.component.html',
  styleUrls: ['./dt-conta-modal.component.css']
})
export class DtContaModalComponent implements OnInit, AfterViewInit {

  form: FormGroup;
  model: any;
  modal: NgbModalRef;
  parentId;

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;


  @Output() OnUpdated = new EventEmitter<any>();

  constructor(
    private modalService: NgbModal,
    private fb: FormBuilder,
    private genericList: GenericListService,
    private DtContaService: DtContaService,
  ) {

  }
  ngAfterViewInit(): void {

  }
  ngOnInit(): void {

  }


  createForm() {


    

    //c
    let _ultimoLanc = this.model && this.model.ultimoLancamento ?
      formatDate(this.model && this.model.ultimoLancamento, 'yyyy-MM-dd', 'en') : null;


    //cc
    let _data = this.model.dtContaCorrente && this.model.dtContaCorrente.data ?
      formatDate(this.model.dtContaCorrente.data, 'yyyy-MM-dd', 'en') : null;

    this.form = this.fb.group({
      id: [this.model.id],
      dtId: [this.parentId],
      saldo: [this.model.saldo, [Validators.required]],
      ultimoLancamento: [_ultimoLanc, [Validators.required]],
      dtStatusId: [this.model.dtStatusId, [Validators.required]],

      //cc          
      ccId: [this.model.dtContaCorrente ? this.model.dtContaCorrente.id :  null],      
      data: [_data],
      valor: [this.model.dtContaCorrente ? this.model.dtContaCorrente.valor : null, [Validators.required]],
      historico: [this.model.dtContaCorrente ? this.model.dtContaCorrente.historico : null, [Validators.required]],
      contaCorrenteTipoLancamentoId: [this.model.dtContaCorrente ? this.model.dtContaCorrente.contaCorrenteTipoLancamentoId : null, [Validators.required]],

    });
    this.LoadSelects();

  }

  open(_model, dtId) {
    this.parentId = dtId;
    if (_model) {
      this.model = _model;
    }
    else {
      this.getNewModel();
    }
    this.createForm();

    this.modal = this.modalService.open(this.content, {
      // size: 'lg',
      //windowClass: 'modal-primary modal-large'
    });


  }


  getNewModel() {


    this.model = {
      id: null,
      dtId: this.parentId,
      saldo: null,
      ultimoLancamento: new Date(),
      dtStatusId: 1,      
      dtContaCorrente:{
        data: new Date(),
        ccId:null
      }
      
    }
  }


  close() {
    this.modal.close();
  }

  SaveEnd() {
    if (this.form.invalid) {
      return;
    }
    console.log(this.form.value);
    this.DtContaService.InsertOrUpdate(this.form.value).subscribe(px => {
      this.OnUpdated.emit(null);
      this.modal.close();
    });
  }


  listStatus = [];
  listTipos = [];
  LoadSelects() {
    this.genericList.GetDtStatus().subscribe(px => {
      this.listStatus = px;
      if (!this.model.dtStatusId && px.length > 0) {
        this.form.controls['dtStatusId'].setValue(px[0].id);
      }
      setTimeout(() => {
        if (this.model.dtStatusId) this.form.controls['dtStatusId'].setValue(this.model.dtStatusId);
      }, 100);

      this.genericList.ListCCTipoLancamento().subscribe(px => {
        this.listTipos = px;
        if (!this.model.contaCorrenteTipoLancamentoId && px.length > 0) {
          this.form.controls['contaCorrenteTipoLancamentoId'].setValue(px[0].id);
        }
        setTimeout(() => {
          if (this.model.contaCorrenteTipoLancamentoId) this.form.controls['contaCorrenteTipoLancamentoId'].setValue(this.model.contaCorrenteTipoLancamentoId);
        }, 100);
      });

    });
  }




  InitContacorrentes(ev) {
    //aqui pode ter o modal tb igual no conta corrente list que tb o chama

    //var t = ev as MDfePercursoListComponent;
    //t.Load('6577C62B-C999-4880-9AD0-E8B36A0CBEBC');
    //t.Load(this.model.id);      
  }
}
