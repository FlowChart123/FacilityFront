import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';

@Component({
  selector: 'app-romaneio-delete-confirm-modal',
  templateUrl: './romaneio-delete-confirm-modal.html',  
})
export class RomaneioDeleteConfirmModalComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnConfirm=new EventEmitter<any>();

  private modal: NgbModalRef;

  constructor(private modalService: NgbModal,private detector: ChangeDetectorRef) {    
     }

  ngOnInit(): void {
  }

  open() {
    this.modal = this.modalService.open(this.content, {
      size: 'sm',
      windowClass: 'modal-primary modal-large'
    });
  }

  Select()
  {
    this.OnConfirm.emit(null);
    this.modal.close();
  }
  
  close() {
    this.modal.close();
  }
}
