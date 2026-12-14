import { Component, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

declare var _searchmapObject:any;

@Component({
  selector: 'app-seletor-places-searchbox',
  templateUrl: './seletor-places-searchbox.component.html',
  styleUrls: ['./seletor-places-searchbox.component.css']
})
export class SeletorPlacesSearchboxComponent implements OnInit {
  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;

  private modal: NgbModalRef;
  @Output() OnSelecionChange=new EventEmitter<any>();
  constructor(
    private modalService: NgbModal,
  ) { }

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
    console.log(_searchmapObject);
    this.modal.close();
  }

}
