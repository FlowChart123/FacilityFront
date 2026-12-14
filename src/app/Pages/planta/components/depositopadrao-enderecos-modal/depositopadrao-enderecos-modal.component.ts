import { Component, ElementRef, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { PlantaDepositoPadraoService } from 'src/app/Business/DataServices/PlantaDepositoPadraoService.';
import { NotificationService } from 'src/app/Business/Services/NotificationService';


@Component({
  selector: 'app-depositopadrao-enderecos-modal',
  templateUrl: './depositopadrao-enderecos-modal.component.html',
  styleUrls: ['./depositopadrao-enderecos-modal.css']
})
export class DepositoPadraoEnderecosModalComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;

  Title = 'Posições Cadastradas';
  data:[];

  constructor(private modalService: NgbModal,
    private notifier: NotificationService,
  ) { }

  closeResult: string;
  ngOnInit(): void {
  }

  
  open(model:any) {
      this.data=model;
      this.modalService.open(this.content, {
        size: 'lg'
      }).result.then((result) => {
        this.closeResult = `Closed with: ${result}`;
      }, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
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
