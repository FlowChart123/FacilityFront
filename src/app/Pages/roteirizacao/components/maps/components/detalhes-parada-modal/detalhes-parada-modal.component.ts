import { Component, ElementRef, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, ModalDismissReasons, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';


@Component({
  selector: 'app-detalhes-parada-modal',
  templateUrl: './detalhes-parada-modal.component.html',
  styleUrls: ['./detalhes-parada-modal.component.css']
})
export class DetalhesParadaModalComponent implements OnInit {

  @Output() OnRemove = new EventEmitter<any>();
  modal: NgbModalRef;

  ngOnInit(): void {
    if (this.data) {
      this.data.map(p => {
        p.selected = false;
      })
    }
  }

  DeleteDocs() {
    let docs = this.data.documentos.filter(p => { return p.selected == true });
    let op = [];
    docs.map(px => {
      op.push(px.documentoId)
    })

    this.roteirizacaoService.RemoverDocumentos(op).subscribe(opa => {
      this.OnRemove.emit(null);
    })
  }

  HasChecks() {
    return this.data.documentos.filter(p => { return p.selected == true }).length > 0;
  }

  @ViewChild('content') content: TemplateRef<any>;
  @Input() data;

  constructor(private modalService: NgbModal,
    private roteirizacaoService: RoteirizacaoService
  ) { }



  open() {
    this.modal = this.modalService.open(this.content);


    // .result.then((result) => {

    // }, (reason) => {

    // });
  }

  Confirm() {
    this.modalService.dismissAll();
  }

  Close() {
    this.modal.close();
  }

  openCentred() {
    this.modal = this.modalService.open(this.content, { centered: true });
  }

  openSmall() {
    this.modalService.open(this.content, {
      size: 'sm'
    });
  }

  GetTotal(field, dec) {
    let total = 0;
    this.data.documentos.map(px => {
      total += px.documento.documento.documentoTotal[field];
    })
    return parseFloat(total.toString()).toFixed(dec);
  }
  openLarge() {
    this.modal = this.modalService.open(this.content, {
      size: 'lg',
    });
  }

  GetDocumentoEtrega() {
    if (this.data.documentos[0].documento.documento.destinatario && this.data.documentos[0].documento.documento.destinatario.pessoaColetaEntregas) {
      //return this.data.documentos[0].documento.documento.destinatario.pessoaColetaEntregas
      return '--';
    }
    else {
      return null;
    }

    //       nt.PessoaColetaEntrega.TempoRecebimentoMedio
    // tnt.PessoaColetaEntrega.JanelaRecebimentoHorario
    // tnt.PessoaColetaEntrega.JanelaRecebimentoSemana
    // tnt.PessoaColetaEntrega.NivelDificuldade
    // tnt.PessoaColetaEntrega.RequerAgendamento
  }
  GetVolatileWeight() {

    let total = 0;
    this.data.documentos.map(px => {
      total += px.documento.documento.documentoTotal['pesoLiquido'];
    })
    let capacidade_veiculo = this.data.romaneio.romaneioCarga.veiculoTipo.capacidadeKg;
    let percent = (total / capacidade_veiculo) * 100;
    if (percent > 100) percent = 100;
    return percent.toFixed(0).toString() + '%';
  }

  GetVolatileVehicle() {
    let total = 0;
    this.data.romaneio.romaneioDocumentos.map(px => {
      total += px.documento.documento.documentoTotal['pesoLiquido'];
    })


    let totalVeiculo = 0;
    this.data.documentos.map(px => {
      totalVeiculo += px.documento.documento.documentoTotal['pesoLiquido'];
    })


    let capacidade_veiculo = this.data.romaneio.romaneioCarga.veiculoTipo.capacidadeKg;
    let percent = (totalVeiculo / total) * 100;
    if (percent > 100) percent = 100;
    return percent.toFixed(0).toString() + '%';
  }
}