import { Component, ElementRef, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, ModalDismissReasons, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
declare var findVal: any;

@Component({
  selector: 'app-matrix-listanotas-modal',
  templateUrl: './matrix-lista-notas-modal.component.html',
  styleUrls: ['./matrix-lista-notas-modal.component.css']
})
export class MatrixListaNotasModalComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;
  @Output() SelecionouNota=new EventEmitter<any>();

  @Input() data;
  modal: NgbModalRef;

  constructor(private modalService: NgbModal,    
  ) { }


  ngOnInit(): void {
  }

  open() {
    this.modal = this.modalService.open(this.content, {
      size: 'xl',
      windowClass: 'lista-notas-modal-window',
      centered: true
    });
    this.modal.result.then(() => {}, () => {});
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
  
  openLarge() {
    this.modal = this.modalService.open(this.content, {
      size: 'xl',
      windowClass: 'lista-notas-modal-window',
      centered: true
    });
  }

  OpenNota(item){
    this.SelecionouNota.emit(item);
  }

  /** Exporta a lista de notas para arquivo CSV (abre no Excel). */
  exportarExcel(): void {
    const list = this.data ?? [];
    if (list.length === 0) return;
    const colKeys: { key: string; header: string }[] = [
      { key: 'numero', header: 'Número' }, { key: 'dataEntrada', header: 'Data Entrada' },
      { key: 'destinatario', header: 'Destinatário' }, { key: 'emitente', header: 'Emitente' },
      { key: 'numeroCliente', header: 'No. Cliente' }, { key: 'remetente', header: 'Remetente' }, { key: 'serie', header: 'Série' }
    ];
    const csvRows: string[] = [colKeys.map(c => this.escapeCsv(c.header)).join(';')];
    for (const item of list) {
      const row = colKeys.map(({ key }) => this.escapeCsv(item[key] != null ? String(item[key]) : ''));
      csvRows.push(row.join(';'));
    }
    const BOM = '\uFEFF';
    const csv = BOM + csvRows.join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `notas-fiscais-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  private escapeCsv(val: string): string {
    if (val == null) return '';
    const s = String(val).replace(/"/g, '""');
    return s.includes(';') || s.includes('"') || s.includes('\n') || s.includes('\r') ? `"${s}"` : s;
  }
}
