import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-menuitem-options-modal',
  templateUrl: './menuitem-options-modal.component.html',
  styleUrls: ['./menuitem-options-modal.component.css']
})
export class MenuitemOptionsModalComponent implements OnInit {

  modal: NgbModalRef;
  @ViewChild('content') content: TemplateRef<any>;

  constructor(private modalService: NgbModal) { }

  ngOnInit(): void {
  }

  menu=null;
  parent=null;

  open(_item,_parent) {

    this.modalService.open(this.content).result.then((result) => {

    }, (reason) => {

    });
    
  }


}
