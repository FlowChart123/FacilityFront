import { AfterViewInit, Component, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-pix-modal',
  templateUrl: './pix-modal.component.html',
  styleUrls: ['./pix-modal.component.css']
})
export class PixModalComponent implements OnInit, AfterViewInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnInitialize = new EventEmitter<any>();
  @Output() OnClose = new EventEmitter<any>();

  private modal: NgbModalRef;

  constructor(private modalService: NgbModal) { }
  ngAfterViewInit(): void {
  }

  public open() {
    this.modal = this.modalService.open(this.content, {
      // size: 'lg',
      windowClass: 'modal-primary modal-large'
    });
    this.modal.result.then(
      (result) => {
        //console.log(`Fechado com sucesso: ${result}`);
        this.OnClose.emit(null);
      },
      (reason) => {
        //console.log(`Fechado/Dispensado por: ${reason}`);
        this.OnClose.emit(null);
      }
    );

  }

  close() {
    this.modal.close();
  }


  ngOnInit(): void {
    this.OnInitialize.emit(this);
  }

  OnPaid(){
    this.modal.close();
  }
}
