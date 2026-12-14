import { Component, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { DtService } from 'src/app/Business/DataServices/DtService';




@Component({
  selector: 'app-dt-documentos-list',
  templateUrl: './dt-documentos-list.component.html',
  styleUrls: ['./dt-documentos-list.component.css']
})
export class DtDocumentosListComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  
  
  @Output() OnUpdateList = new EventEmitter<any>();

  Title = '';
  data = [];
  totais;
  chave = '';
  romaneioId = '';
  dtId = '';

  private modal: NgbModalRef;

  constructor(
    private documentoService: DocumentosService,
    private DTService: DtService,
    private modalService: NgbModal,
  ) { }

  ngOnInit(): void {
  }

  clear(){
    this.data=[]; 
    this.romaneioId='';   
  }

  open(dtId, rom) {
    this.romaneioId = rom.id;
    this.dtId = dtId;
    this.Title = 'Documentos do Romaneio: ' + rom.numero;
    
    this.DTService.ListDocumentos(dtId, rom.id).subscribe(px => {
      this.data = px.items;
      this.totais = px.totais;
    })
  }

  RefreshList() {
    this.DTService.ListDocumentos(this.dtId, this.romaneioId).subscribe(px => {
      this.data = px.items;
      this.totais = px.totais;
      this.OnUpdateList.emit(null);
    })
  }

  addNfe() {
    if (!this.chave || this.chave.length == 44) {
      var t = 0;
      this.data.map(pp => {
        if (pp.chave == this.chave) t = 1;
      });

      if (t == 1) {
        alert('Documento já foi adicionado!');
        return;
      }
      if (this.chave != '') {
        this.documentoService
          .getByChave(this.chave)
          .subscribe(async (ret) => {
            if (ret) {
              const nf = {
                tipoDoc: ret.chave.substr(20, 2) == "55" ? "NFe" : "CTe",
                tipoDocumentoId: ret.tipoDocumentoId,
                dataEmissao: ret.dataEmissao,
                numero: ret.numero,
                serie: ret.serie,
                chave: ret.chave,
                volumes: ret.documentoTotal?.volumes || 1,
                pesoLiquido: ret.documentoTotal?.pesoLiquido || 0,
                metragemCubica: ret.documentoTotal?.metragemCubica || 0,
                pesoBruto: ret.documentoTotal?.pesoBruto || 0,
                pesoCubado: ret.documentoTotal?.pesoCubado || 0,
                valorDaNota: ret.documentoTotal?.valorNota || 0,
                id: ret.id,
              };
              this.DTService.AddDocumento(this.romaneioId, nf.id).subscribe(px => {
                this.RefreshList();
              });
            }
            else {
              alert('Documento não encontrado!');
            }
          });
      } else {
        //this.openModalDocs(this.modalPesquisaDocumentos);
      }
    }
    //VAI MESCLAR OS DOCUMENTOS DE OUTRO ROMANEIO
    else {
      this.DTService.MixRomaneio(this.chave, this.romaneioId).subscribe(px => {
        this.chave='';
        this.RefreshList();
      });
    }
  }

  RemoveDocumento(doc) {
    this.DTService.RemoveDocumento(this.romaneioId, doc.documentoId).subscribe(px => {
      this.RefreshList();
    });
  }

  MunicipioSelected(ev){

  }
}
