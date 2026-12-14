import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { DtContaService } from 'src/app/Business/DataServices/DtContaService';
import { DtContaModalComponent } from '../dt-conta-modal/dt-conta-modal.component';
import { DTContaCorrenteListComponent } from '../ContaCorrenteItems/dt-conta-corrente-list/dt-conta-corrente-list.component';

@Component({
  selector: 'app-dt-conta-list',
  templateUrl: './dt-conta-list.component.html',
  styleUrls: ['./dt-conta-list.component.css']
})
export class DTContaListComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnUpdateList = new EventEmitter<any>();
  @ViewChild('contaModal') contaModal: DtContaModalComponent;
  @ViewChild('items') items: DTContaCorrenteListComponent;
  

  Title = '';
  data = [];
  dtId = '';
  selectedContaId:null;

  private modal: NgbModalRef;

  constructor(
    private documentoService: DocumentosService,
    private DTContaService: DtContaService,
    private modalService: NgbModal,
  ) { }

  ngOnInit(): void {
  } 

  actuaDt;
  open(dtId, dt) {
    this.selectedContaId=null;
    this.dtId = dtId;
    this.actuaDt = dt;
    this.Title = 'Contas DT: ' + dt.numero ;
    this.GetContas(dtId);
  }

  SelectConta(item){
    this.selectedContaId=item.id;
    this.items.open(item.id);
  }

  GetContas(id) {
    this.DTContaService.List(id).subscribe(px => {
      this.data = px;
    })
  }


  add() {
    this.contaModal.open(null, this.dtId);
  }

  edit(item) {
    this.contaModal.open(item, this.dtId);    
  }

  RemoveItem(item) {
    this.DTContaService.Delete(item.id).subscribe(px => {
      this.GetContas(this.dtId);
    });
  }
  
  ContaUpdated() {
    this.GetContas(this.dtId);
  }
  CanAdd(){
    if (this.data && this.data.length>=1){
      return false;
    } else return true;
  }
}
