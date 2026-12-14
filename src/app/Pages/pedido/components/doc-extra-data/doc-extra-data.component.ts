import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-doc-extra-data',
  templateUrl: './doc-extra-data.component.html',
})
export class DocExtraDataComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnConfirm = new EventEmitter<any>();

  private modal: NgbModalRef;

  constructor(private fb: FormBuilder,
    private modalService: NgbModal,
  ) { }
  form: FormGroup;

  ngOnInit(): void {
  }

  GetValues() {
    return this.form.value;
  }

  Reset(){
    this.form.reset();
  }  
  Open(item) {    
    this.form = this.fb.group
      (
        {
          id: [item.id],
          cEANTrib: [item.cEANTrib],
          ncm: [item.ncm],
          uTrib: [item.uTrib],
          qTrib: [item.qTrib],
          lote: [item.lote],
          cEan:[item.cEan],
          cfop:[item.cfop],
          xPed:[item.xPed],
          nItem:[item.nItem],
        }
      )

    this.modal = this.modalService.open(this.content, {
      size: 'lg',
      windowClass: 'modal-primary modal-large'
    });

  }

  
  close() {
    this.modal.close();
  }
  
  Confirm(){    
    this.OnConfirm.emit(this.form.value);
    this.close();    
  }
}
