import { Component, ElementRef, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { PlantaDepositoPadraoService } from 'src/app/Business/DataServices/PlantaDepositoPadraoService.';
import { NotificationService } from 'src/app/Business/Services/NotificationService';


@Component({
  selector: 'app-insercaomanual-form',
  templateUrl: './insercaomanual-form.component.html',
  styleUrls: ['./insercaomanual-form.css'],
  providers:[PlantaDepositoPadraoService]
})
export class InsercaoManualFormComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;
  @Input() ParentId;
  @Output() OnUpdated = new EventEmitter<any>();
  @Output() Start = new EventEmitter<any>();

  constructor(private modalService: NgbModal,
    private fb: FormBuilder,private servico: PlantaDepositoPadraoService,
    private notifier: NotificationService,
  ) { }

  closeResult: string;
  submitted = false;
  ngOnInit(): void {
  }

  model: any;
  form: FormGroup;
  createForm() {    
    this.form = this.fb.group
      (
        {
          entradas: [''],
        }
      )
  }

  open() {

    

   this.modalService.open(this.content, {
      size: 'lg'
    }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });

  
    
    setTimeout(() => {
      this.createForm();
      this.Start.emit(this);
    }, 200);
    
  }


  Confirm() {
    this.modalService.dismissAll();
  }

  SaveEnd() {    
    if (!this.form.invalid)
    {
      
      let vr = this.form.value;
      let posicoes = vr.entradas;
      let pos=posicoes.split(';');
      

      let tmp={
        posicoes:pos,
        plantaDepositoId: this.ParentId
      }

      this.servico.GerarManualmente(tmp).subscribe(px=>{
        this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
        this.OnUpdated.emit(null);
        this.modalService.dismissAll();
      })
    }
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
