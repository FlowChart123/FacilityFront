import { Component, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, ModalDismissReasons, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';

@Component({
  selector: 'app-codigo-cliente-serch-modal-body',
  templateUrl: './codigo-cliente-serch-modal-body.component.html',
  styleUrls: ['./codigo-cliente-serch-modal-body.css']
})
export class CodigoClienteSerchModalBodyComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;
  @Output() OnSelected = new EventEmitter<any>();
  searchTerm='';

  private modal: NgbModalRef;

  constructor(private modalService: NgbModal,
    private genericService: GenericListService
  ) { }
  data = [];

  ngOnInit(): void {


  }

  getFilter(){
    if (this.searchTerm!=''){
      return this.data.filter(p=>{
        return p.id.toString().indexOf(this.searchTerm)>-1 ||
        p.cliente.toLowerCase().indexOf(this.searchTerm.toLowerCase())>-1
      });
    }
    else return this.data;
  }
  
  open() {
    this.modal = this.modalService.open(this.content, {
      // size: 'lg',
      // windowClass: 'modal-primary modal-large'
    });

    this.genericService.ComprovaMaisClienteCodigo().subscribe(px => {
      this.data = px;
    })
  }


  Confirm(item) {    
    this.OnSelected.emit(item);
    this.modal.close();
  }
  Limpar(){
    this.OnSelected.emit(null);
    this.modal.close();
  }
}
