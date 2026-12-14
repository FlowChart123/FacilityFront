import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input, AfterViewInit, NgZone } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';
import { EnderecamentoService } from 'src/app/Business/DataServices/EnderecamentoService';

declare var NormalizadorAutoComplete: any;
declare var $: any;

@Component({
  selector: 'app-endereco-normalizador-roteirizacao-modal',
  templateUrl: './endereco-normalizador-roteirizacao-modal.html',
  styleUrls: ['./endereco-normalizador-roteirizacao-modal.css']
})
export class EnderecoNormalizadorRoteirizacaoModalComponent implements OnInit, AfterViewInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnConfirm = new EventEmitter<any>();

  addressSelected = null;


  data = [];

  private modal: NgbModalRef;

  constructor(private modalService: NgbModal, private detector: ChangeDetectorRef,
    private ngZone: NgZone,
    private enderecoService: EnderecamentoService
  ) {

    window['enderecamento'] = { component: this, zone: this.ngZone, corrigirEndereco: (endereco) => this.ChangeEndereco(endereco), };

  }

  ChangeEndereco(e) {
    if (this.addressSelected != null) {
      this.addressSelected.correct = true;
      this.addressSelected.location.formattedAddress = e;
    }
  }
  ngOnInit(): void {
  }

  initialized = false;
  ngAfterViewInit(): void {

  }
  open() {
    this.modal = this.modalService.open(this.content, {
      size: 'md',
      windowClass: 'modal-primary modal-large'
    });
  }

  Select() {
    let filtro = this.data.filter(p => {
      return p.correct == true;
    })
    if (filtro && filtro.length > 0) {
      let x = [];

      filtro.map(pxx => {
        let tmp = {
          id: pxx.enderecoServicoId,
          endereco: pxx.location.formattedAddress
        }
        x.push(tmp);
      })

      let send={
        enderecos: x
      }
      this.enderecoService.UpdateEnderecoDocumento(send).subscribe(pc => {
        this.OnConfirm.emit(null);
        this.modal.close();    
      })
    }    
  }

  AutoComplete() {
    NormalizadorAutoComplete();
  }

  setData(d) {
    console.log(d);
    d.map(px => {
      px.correct = false;
      px.selected = false;
    });

    this.data = d;
    if (this.initialized == false) {
      NormalizadorAutoComplete();
      this.initialized = true;
    }
  }

  ChangeLine(item) {
    this.data.map(px => {
      px.selected = false;
    })
    item.selected = true;
    this.addressSelected = item;
    $('#addressInput').val(this.addressSelected.location.formattedAddress);

  }

  close() {
    this.modal.close();
  }
}
