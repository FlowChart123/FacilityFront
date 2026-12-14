import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { DtContaService } from 'src/app/Business/DataServices/DtContaService';
import { DtContaCorrenteModalComponent } from '../dt-conta-corrente-modal/dt-conta-corrente-modal.component';
import { DtContaCorrenteService } from 'src/app/Business/DataServices/DtContaCorrenteService';

@Component({
  selector: 'app-dt-conta-corrente-list',
  templateUrl: './dt-conta-corrente-list.component.html',
  styleUrls: ['./dt-conta-corrente-list.component.css']
})
export class DTContaCorrenteListComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnUpdateList = new EventEmitter<any>();
  @ViewChild('contaCorrenteModal') contaCorrenteModal: DtContaCorrenteModalComponent;

  Title = '';
  data = [];
  contaId: null;

  private modal: NgbModalRef;

  constructor(
    private documentoService: DocumentosService,
    private dtccService: DtContaCorrenteService,
    private modalService: NgbModal,
  ) { }

  ngOnInit(): void {
  }


  open(contaId) {
    this.contaId = contaId;
    this.GetContas(contaId);
  }

  GetContas(id) {
    this.dtccService.List(id).subscribe(px => {
      this.data = px;
    })
  }


  add() {
    this.contaCorrenteModal.open(null, this.contaId);
  }

  edit(item) {
    this.contaCorrenteModal.open(item, this.contaId);
  }

  RemoveItem(item) {
    this.dtccService.Delete(item.id).subscribe(px => {
      this.GetContas(this.contaId);
    });
  }

  ContaUpdated() {
    this.GetContas(this.contaId);
  }

  InitContacorrentes(ev) {
    //var t = ev as MDfePercursoListComponent;
    //t.Load('6577C62B-C999-4880-9AD0-E8B36A0CBEBC');
    //t.Load(this.model.id);      
  }

}
