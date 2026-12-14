import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, ModalDismissReasons, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';

@Component({
  selector: 'app-codigo-cliente-serch-modal',
  templateUrl: './codigo-cliente-serch-modal.component.html',
  styleUrls: ['./codigo-cliente-serch-modal.css']
})
export class CodigoClienteSerchModalComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;
  @Output() OnSelected = new EventEmitter<any>();
  @Input() Disabled = false;

  private modal: NgbModalRef;

  constructor(private modalService: NgbModal,
    private genericService: GenericListService
  ) { }
  data = [];

  ngOnInit(): void {


  }

  getDados() {
    this.genericService.ComprovaMaisClienteCodigo().subscribe(px => {
      this.data = px;
    })
  }

  searchTerm = '';
  getFilter() {
    if (this.searchTerm != '') {
      return this.data.filter(p => {
        return p.id.toString().indexOf(this.searchTerm) > -1 ||
          p.cliente.toLowerCase().indexOf(this.searchTerm.toLowerCase()) > -1
      });
    }
    else return this.data;
  }

  getDadosWithInitialize(id) {
    this.genericService.ComprovaMaisClienteCodigo().subscribe(px => {
      this.data = px;
      let item = px.filter(p => {
        return p.id == id;
      });

      if (item && item.length > 0) {
        this.Confirm(item[0]);
      }
    })
  }

  open() {
    if (this.Disabled == true) return;
    this.modal = this.modalService.open(this.content, {
      // size: 'lg',
      // windowClass: 'modal-primary modal-large'
    });
    this.getDados();
  }


  Confirm(item) {
    this.OnSelected.emit(item);
    this.modal.close();
  }

  Limpar() {
    if (this.Disabled == true) return;
    this.OnSelected.emit(null);
    this.modal.close();
  }
}
