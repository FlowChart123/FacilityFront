import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { DtService } from 'src/app/Business/DataServices/DtService';
import { MDfeService } from 'src/app/Business/DataServices/MDfeService';
import { MDfeModalComponent } from '../mdfe-modal/mdfe-modal.component';
import { SeletorMunicipiosModalComponent } from '../seletor-municipios-modal/seletor-municipios-modal.component';
import { DTMDFEPercursoService } from 'src/app/Business/DataServices/DTMDFEPercursoService';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';




@Component({
  selector: 'app-mdfe-percursp-list',
  templateUrl: './mdfe-percurso-list.component.html',
  styleUrls: ['./mdfe-percurso-list.component.css']
})
export class MDfePercursoListComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnUpdateList = new EventEmitter<any>();
  @ViewChild('mdfeModal') mdfeModal: MDfeModalComponent;
  @Output() OnInit = new EventEmitter<any>();
  @Input() parentId;

  Title = '';
  data = [];
  //totais;
  chave = '';
  dtId = '';
  estados = [];

  private modal: NgbModalRef;

  constructor(
    private service: DTMDFEPercursoService,
    private genericList: GenericListService,
    private notifier: NotificationService,
  ) { }

  ngOnInit(): void {
    this.LoadSelects();
    this.OnInit.emit(this);
  }

  _id;

  Load(mdfeId) {
    //this.dtId='BE1BDE98-9790-4DE1-80EC-009FF9D11E7A';
    this._id = mdfeId;
    this.service.List(mdfeId).subscribe(p => {
      this.data = p;
      console.log(p);
    })


    // this.DTService.ListDocumentos(dtId, rom.id).subscribe(px => {
    //   this.data = px.items;
    //   this.totais = px.totais;
    // })
  }



  add() {
    let tmp = {
      id: null,
      estadoId: this.estados[0].id,
      ordem: this.data.length + 1,
      dtMdfeId: this.parentId
    }
    this.service.InsertOrUpdate(tmp).subscribe(px => {
      this.Load(this._id);
    })
  }

  edit(item) {
    this.mdfeModal.open(item, this.dtId);
  }

  RemoveItem(item) {
    // this.DTService.RemoveDocumento(this.dtId, doc.documentoId).subscribe(px => {
    //   this.RefreshList();
    // });
  }
  OnUpdated() {

  }

  ChangeEstado(item, ev) {
    item.estadoId = ev.target.value;
    this.service.InsertOrUpdate(item).subscribe(px => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      this.Load(this._id);
    })
  }

  ChangePosition(item, ev) {
    let nvalue = ev.target.value;
    this.service.ChangePosition(item.id, nvalue, this.parentId).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      this.Load(this._id);
    })

  }

  LoadSelects() {
    this.genericList.ListEstados().subscribe(px => {
      this.estados = px;
    })
  }
}
