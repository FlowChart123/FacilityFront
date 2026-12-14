import { Component, ElementRef, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, ModalDismissReasons, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
declare var findVal: any;

@Component({
  selector: 'app-rota-detalhes-modal',
  templateUrl: './rota-detalhes-modal.component.html',
  styleUrls: ['./rota-detalhes-modal.component.css']
})
export class RotaDetalhesModalComponent implements OnInit {


  @ViewChild('content') content: TemplateRef<any>;
  @Output() OnNotaRemovida = new EventEmitter<any>();

  @Input() data;
  @Input() editMode;
  modal: NgbModalRef;

  constructor(private modalService: NgbModal,
    private roteirizacaoService: RoteirizacaoService
  ) { }


  ngOnInit(): void {
  }

  open() {
    this.modalService.open(this.content).result.then((result) => {

    }, (reason) => {

    });
  }

  Confirm() {
    this.modalService.dismissAll();
  }

  openCentred() {
    this.modalService.open(this.content, { centered: true });
  }

  openSmall() {
    this.modalService.open(this.content, {
      size: 'sm'
    });
  }
  close() {
    this.modal.close();

  }

  coletaEntrega = {
    tempoRecebimentoMedio: '',
    janelaRecebimentoHorario: '',
    janelaRecebimentoSemana: '',
    nivelDificuldade: '',
    requerAgendamento: ''
  }
  documentoTmsDetalhes = {
    agendamentoData: '',
    agendamentoHorario: '',
    agendamentoDetalhe: '',
    agendamentoPeriodo: '',
    agendamentoSenha: '',
  }
  openLarge() {

    let documentoDest = this.data.detalhes[0].documento;
    // let documento = this.data.detalhes[0].documento.documento1s[0];
    // let documentoTm = documento.documentoTm;
    // let tms = documentoTm.documentoTmsDetalhes; //[]    
    // console.log(documentoDest);

    let tms = findVal(documentoDest, 'documentoTmsDetalhe');
    let entr = findVal(documentoDest, 'pessoaColetaEntregas');

    if (tms && tms.length > 0) {
      let t = tms[0];
      this.documentoTmsDetalhes.agendamentoData = t.agendamentoData;
      this.documentoTmsDetalhes.agendamentoDetalhe = t.agendamentoDetalhe;
      this.documentoTmsDetalhes.agendamentoHorario = t.agendamentoHorario;
      this.documentoTmsDetalhes.agendamentoPeriodo = t.agendamentoPeriodo;
      this.documentoTmsDetalhes.agendamentoSenha = t.agendamentoSenha;

    }
    if (entr && entr.length > 0) {
      let e = entr[0];
      this.coletaEntrega.janelaRecebimentoHorario = e.janelaRecebimentoHorario;
      this.coletaEntrega.janelaRecebimentoSemana = e.janelaRecebimentoSemana;
      this.coletaEntrega.nivelDificuldade = e.nivelDificuldade;
      this.coletaEntrega.requerAgendamento = e.requerAgendamento;
      this.coletaEntrega.tempoRecebimentoMedio = e.tempoRecebimentoMedio;
    }

    this.modal = this.modalService.open(this.content, {
      // size: 'lg'
    });
  }

  RemoverNota(d) {
    let doc=d.documentoId;
    this.roteirizacaoService.RemoverDocumentoRomaneio(doc).subscribe(px=>{
      this.OnNotaRemovida.emit(null); //null pq é apenas para atualizar o grid
    });
  }

}
