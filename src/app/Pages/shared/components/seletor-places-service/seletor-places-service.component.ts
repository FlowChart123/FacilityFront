import { Component, EventEmitter, NgZone, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { EnderecamentoService } from 'src/app/Business/DataServices/EnderecamentoService';

declare var _searchServiceMapObject:any;

@Component({
  selector: 'app-seletor-places-service',
  templateUrl: './seletor-places-service.component.html',
  styleUrls: ['./seletor-places-service.component.css'],
  providers: [EnderecamentoService]
})
export class SeletorPlacesServiceComponent implements OnInit {
  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;

  private modal: NgbModalRef;
  @Output() OnSelecionChange=new EventEmitter<any>();

  constructor(
    private modalService: NgbModal, private ngZone: NgZone, 
    private _enderecoService: EnderecamentoService
    
  ) { }

  ngOnInit(): void {
    window['sendLoationSearchReference'] = { component: this, zone: this.ngZone, sendLoationSearch: (mk) => this.sendLoationSearch(mk), };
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

  
  sendLoationSearch(mk){
    console.log(mk); 
  }

  Confirm(item) {      
    this._enderecoService.ParseAddressPacket(_searchServiceMapObject).subscribe(px=>{
      px.formatted=_searchServiceMapObject.formatted;
      this.OnSelecionChange.emit(px);
    });
  }

}
