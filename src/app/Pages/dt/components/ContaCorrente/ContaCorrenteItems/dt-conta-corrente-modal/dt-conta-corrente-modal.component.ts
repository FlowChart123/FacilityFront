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
  selector: 'app-dt-conta-corrente-modal',
  templateUrl: './dt-conta-corrente-modal.component.html',
  styleUrls: ['./dt-conta-corrente-modal.component.css']
})
export class DtContaCorrenteModalComponent implements OnInit, AfterViewInit {

  form: FormGroup;
  model: any;
  modal: NgbModalRef;
  parentId;

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;


  @Output() OnUpdated = new EventEmitter<any>();
  @Output() OnInit = new EventEmitter<any>();

  constructor(
    private modalService: NgbModal,
    private fb: FormBuilder,
    private genericList: GenericListService,
    private dtccService: DtContaCorrenteService,
  ) {

  }
  ngAfterViewInit(): void {

  }
  ngOnInit(): void {
    this.OnInit.emit(this);
  }


  createForm() {

    let _data = this.model && this.model.data ?
      formatDate(this.model && this.model.data, 'yyyy-MM-dd', 'en') : null;

    this.form = this.fb.group({
      id: [this.model.id],
      dtContaId: [this.parentId],
      data: [_data],
      valor: [this.model.valor, [Validators.required]],
      ordem: [this.model.ordem],
      historico: [this.model.historico, [Validators.required]],
      contaCorrenteTipoLancamentoId: [this.model.contaCorrenteTipoLancamentoId, [Validators.required]],
    });
    this.LoadSelects();

  }

  open(_model, _contaId) {
    this.parentId = _contaId;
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
      dtContaId: this.parentId,            
      data: new Date(),
      valor: null,
      historico: null,
      ordem: 0,
      contaCorrenteTipoLancamentoId: 1,
    }
  }


  close() {
    this.modal.close();
  }

  SaveEnd() {
    if (this.form.invalid) {
      return;
    }
    this.dtccService.InsertOrUpdate(this.form.value).subscribe(px => {
      this.OnUpdated.emit(null);
      this.modal.close();
    });
  }


  listTipos = [];  
  LoadSelects() {
    this.genericList.ListCCTipoLancamento().subscribe(px => {
      this.listTipos = px;
      if (!this.model.contaCorrenteTipoLancamentoId && px.length > 0) {
        this.form.controls['contaCorrenteTipoLancamentoId'].setValue(px[0].id);
      }
      setTimeout(() => {
        if (this.model.contaCorrenteTipoLancamentoId) this.form.controls['contaCorrenteTipoLancamentoId'].setValue(this.model.contaCorrenteTipoLancamentoId);
      }, 100);
    });
  }

}
