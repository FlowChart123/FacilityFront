import { ChangeDetectorRef, Component, ElementRef, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { TccContentModalComponent } from '../tcc-content-modal/tcc-content-modal.component';
import { TransportadorContaCorrenteService } from 'src/app/Business/DataServices/TrnasportadorContaCorrenteService';


@Component({
  selector: 'app-trans-cc-modal',
  templateUrl: './trans-cc-modal.component.html',  
})
export class TransCCModalComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;
  @Output() OnUpdated = new EventEmitter<any>();
  formulario: TccContentModalComponent;

  constructor(private modalService: NgbModal,
    private service: TransportadorContaCorrenteService
  ) { }

  closeResult: string;

  ngOnInit(): void {

  }

  model=null;
  open(model) {    
    this.model=model;    
    var resulter = this.modalService.open(this.content, {
      size: 'lg'
    }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  
  }

  Confirm() {        
    if (this.formulario.form.invalid) return;
    
    this.modalService.dismissAll();
    var vr = this.formulario.form.value;      
    vr.contaCorrenteTipoLancamentoId=this.formulario.dropLancamento.GetValue().id;
    console.log(vr);
    this.service.InsertOrUpdate(vr).subscribe(px=>{
      this.OnUpdated.emit(null);
    });
    
  }
  ChangeDropdown(tipo, evt) {

  }
  onSubmit() {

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

  OnInitializeForm(ev){
    let dtx=ev as TccContentModalComponent;    
    this.formulario=dtx;   
    dtx.SetData(this.model);
  }
}
