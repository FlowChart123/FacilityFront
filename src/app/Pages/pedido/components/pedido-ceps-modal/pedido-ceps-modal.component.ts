import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';
import { Observable } from 'rxjs'; 
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';

@Component({
  selector: 'app-pedido-ceps-modal',
  templateUrl: './pedido-ceps-modal.component.html',  
})
export class PedidosCepsModalComponent implements OnInit {

  @Input() data;
  @Input() Title="Localizar CEP";  


  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;

  private modal: NgbModalRef;
  @Output() OnSelecionChange=new EventEmitter<any>();

  constructor(private modalService: NgbModal,
    private detector: ChangeDetectorRef,  private _supService: PessoaService,
    private trasTnt: TransportadorTntService
  ) {
     }

  ngOnInit(): void {
  }

  open() {    
    this.modal = this.modalService.open(this.content, {
      size: 'lg',
      windowClass: 'modal-primary modal-large'
    });
  }

  close() {
    this.modal.close();
  }

  Confirm(item) {   
    this.OnSelecionChange.emit(item);    
    //this.modal.close();
  }
  
}
