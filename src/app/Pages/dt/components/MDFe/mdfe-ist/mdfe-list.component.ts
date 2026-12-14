import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { DtService } from 'src/app/Business/DataServices/DtService';
import { MDfeService } from 'src/app/Business/DataServices/MDfeService';
import { MDfeModalComponent } from '../mdfe-modal/mdfe-modal.component';
import { SeletorMunicipiosModalComponent } from '../seletor-municipios-modal/seletor-municipios-modal.component';




@Component({
  selector: 'app-mdfe-list',
  templateUrl: './mdfe-list.component.html',
  styleUrls: ['./mdfe-list.component.css']
})
export class MDfeListComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnUpdateList = new EventEmitter<any>();
  @ViewChild('mdfeModal') mdfeModal: MDfeModalComponent;

  Title = '';
  data = [];
  //totais;
  chave = '';
  dtId = '';


  private modal: NgbModalRef;

  constructor(
    private documentoService: DocumentosService,
    private DTService: DtService,
    private mdfeService: MDfeService,
    private modalService: NgbModal,
  ) { }

  ngOnInit(): void {
  }

  actuaDt;
  open(dtId, dt) {
    this.dtId = dtId;
    this.actuaDt = dt;
    this.Title = 'MDfe do Documento de Transporte: ' + dt.numero;

    //this.dtId='BE1BDE98-9790-4DE1-80EC-009FF9D11E7A';
    this.GetMdfes(dtId);


    // this.DTService.ListDocumentos(dtId, rom.id).subscribe(px => {
    //   this.data = px.items;
    //   this.totais = px.totais;
    // })
  }

  GetMdfes(id) {
    this.mdfeService.List(id).subscribe(px => {
      this.data = px;
    })
  }

  RefreshList() {
    this.DTService.ListDocumentos(this.dtId, this.dtId).subscribe(px => {
      this.data = px.items;
      //this.totais = px.totais;
      this.OnUpdateList.emit(null);
    })
  }

  add() {
    this.mdfeModal.open(null, this.dtId);
  }

  edit(item) {
    this.mdfeModal.open(item, this.dtId);
  }

  RemoveItem(item) {
    // this.DTService.RemoveDocumento(this.dtId, doc.documentoId).subscribe(px => {
    //   this.RefreshList();
    // });
  }
  MdfeUpdated() {
    this.GetMdfes(this.dtId);
  }
}
