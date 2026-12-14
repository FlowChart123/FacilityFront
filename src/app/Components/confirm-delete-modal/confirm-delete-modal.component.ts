import { Component, ElementRef,EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-confirm-delete-modal',
  templateUrl: './confirm-delete-modal.component.html',
  styleUrls: ['./confirm-delete-modal.component.sass'],
})
export class ConfirmDeleteModalComponent implements OnInit {

  @ViewChild('content') content:TemplateRef<any>; 
  @Output() OnConfirmDelete=new EventEmitter<any>(); 

  constructor(private modalService: NgbModal) { }

  closeResult: string;

  ngOnInit(): void {
  }
  
  open() {    
    this.modalService.open(this.content, {
      size: 'sm'
    }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  Confirm()
  {
    this.OnConfirmDelete.emit();
    this.modalService.dismissAll();
  }
  
  openCentred(content) {
    this.modalService.open(content, { centered: true });
  }

  openSmall(content) {
    this.modalService.open(content, {
      size: 'sm'
    });
  }

  openLarge(content) {
    this.modalService.open(content, {
      size: 'lg'
    });
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }
}
