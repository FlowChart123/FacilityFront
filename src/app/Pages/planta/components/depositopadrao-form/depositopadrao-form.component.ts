import { Component, ElementRef, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { PlantaDepositoPadraoService } from 'src/app/Business/DataServices/PlantaDepositoPadraoService.';
import { NotificationService } from 'src/app/Business/Services/NotificationService';


@Component({
  selector: 'app-depositopadrao-form',
  templateUrl: './depositopadrao-form.component.html',
  styleUrls: ['./depositopadrao-form.css'],
  providers:[PlantaDepositoPadraoService]
})
export class DepositoPadraoFormComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;
  @Output() OnUpdated = new EventEmitter<any>();
  @Output() Start = new EventEmitter<any>();

  Title = 'Adicionar novo padrão';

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
          id: [this.model.id],
          inicioRua: [this.model.inicioRua, [Validators.required,Validators.minLength(3),Validators.maxLength(3)]],
          lado: [this.model.lado, [Validators.required]],
          plantaDepositoId: [this.model.plantaDepositoId, [Validators.required]], 
          inicioPredio: [this.model.inicioPredio, [Validators.required,Validators.minLength(3),Validators.maxLength(3)]],
          inicioAndar: [this.model.inicioAndar, [Validators.required,Validators.minLength(3),Validators.maxLength(3)]],
          inicioApartamento: [this.model.inicioApartamento, [Validators.required]],
          finalRua: [this.model.finalRua, [Validators.required,Validators.minLength(3),Validators.maxLength(3)]],
          finalPredio: [this.model.finalPredio, [Validators.required,Validators.minLength(3),Validators.maxLength(3)]],
          finalAndar: [this.model.finalAndar, [Validators.required,Validators.minLength(3),Validators.maxLength(3)]],
          finalApartamento: [this.model.finalApartamento, [Validators.required,Validators.minLength(3),Validators.maxLength(3)]],
        }
      )
  }

  subTitle = '';

  setSubTitle(d) {
    if (d == 'E') {
      this.subTitle = '(LADO ESQUERDO)';
    }
    else {
      this.subTitle = '(LADO DIREITO)';
    }
  }

  open(model, lado = null, depositoId=null) {

    if (model != null) {
      if (model.lado == null || model.lado == '' && lado == null) {
        alert('Não há lado informado para editar o registro. Exclua e recrie o registro!');
        return;
      }
    }
    

   this.modalService.open(this.content, {
      size: 'lg'
    }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });

    if (model == null) {
      this.Title = 'Adicionar novo padrão';
      this.CreateNewModel(lado, depositoId);
    }
    else {
      this.Title = 'Editar padrão';
      this.model = model;      
      this.setSubTitle(model.lado);
      this.createForm();
    }

    setTimeout(() => {
      this.Start.emit(this);
    }, 200);
    
  }


  CreateNewModel(_lado,_depositoId) {    

    var ln = {
      id: null,
      inicioRua: '',
      lado: _lado,
      plantaDepositoId: _depositoId,
      inicioPredio: '',
      inicioAndar: '',
      inicioApartamento: '',
      fimRua: '',
      fimPredio: '',
      fimAndar: '',
      fimApartamento: ''
    };
    this.model = ln;
    this.setSubTitle(_lado);
    this.createForm();
  }

  Confirm() {
    this.modalService.dismissAll();
  }

  SaveEnd() {
    //this.submitted=true; 
    if (!this.form.invalid)
    {
      this.servico.InsertOrUpdate(this.form.value).subscribe(px=>{
        this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
        if (!this.model.id) {
          this.OnUpdated.emit(null);
          this.modalService.dismissAll();
        }
        else
        {
          this.OnUpdated.emit(null);
        }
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
