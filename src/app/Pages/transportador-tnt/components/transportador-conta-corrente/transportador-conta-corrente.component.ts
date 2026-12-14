import { formatDate } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TransportadorContaService } from 'src/app/Business/DataServices/TrnasportadorContaService';
import { FormBaseComponent } from 'src/app/Components/form-base/form-base.component';
import { ChangeDetectionStrategy } from '@angular/compiler/src/core';
import { TransportadorCcItemsComponent } from '../conta-corrente/transportador-cc-items/transportador-cc-items.component';

@Component({
  selector: 'app-transportador-conta-corrente',
  templateUrl: './transportador-conta-corrente.component.html',  
  providers: [TransportadorContaService]
})
export class TransportadorContaCorrenteComponent extends FormBaseComponent implements OnInit {
  //itemslancamentos
  @ViewChild("itemslancamentos" ) itemslancamentos:TransportadorCcItemsComponent;
  
  constructor(private tcService: TransportadorContaService,
    private fb: FormBuilder,
    private changer: ChangeDetectorRef
  ) {
    super();
  }
  form: FormGroup;
  
  
  model = null;
  isEmpty = false;
  InsertMode = false;
  submitted = false;


  getForm(){
    return this.form.value;
  }

  buildForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id, []],
          transportadorId: [this.model.transportadorId, []],
          ultimoLancamento: [this.model.ultimoLancamento, [Validators.required]],
          saldo: [this.model.saldo, [Validators.required]],
        });

       
  }
  GetSaldo(){
    return  this.form.controls['saldo'].value;
  }

  SetSaldo(vr){
    this.form.controls['saldo'].setValue(vr);
  }
  OnSubmit(ev) {

  }

  parentModel=null;
  SetId(id){
    this.model.id=id;
    this.form.controls["id"].setValue(id);
    this.isEmpty=false;
  }

  SetModel(px) {
    this.parentModel=px;
    
    this.tcService.LoadByTransp(px.id).subscribe(p => {
      this.model = p;            
      if (p != null) {     
        //como esta vindo do backend sempre gerado
        //normalmente vai sempre cair aqui nesse bloco pois quando nao há conta é gerada   
        this.isEmpty = false;
        this.model.ultimoLancamento=formatDate(p.ultimoLancamento, 'yyyy-MM-dd', 'en'),
        this.buildForm();        
      }
      else {                
        this.isEmpty = true;
        this.CreateNewAccount();
      }
    });
  }

  CreateNewAccount() {
    this.model = {
      id: null,
      transportadorId: this.parentModel.id,
      ultimoLancamento: formatDate(new Date(), 'yyyy-MM-dd', 'en'),
      saldo: 0
    };
    this.buildForm();
  }


  AddConta() {
    this.InsertMode = true;
  }
  ngOnInit(): void {
  }

  GetValues() {
    let vr = this.form.value;
    return vr;    
  }
  NewItem()
  {
    this.changer.detectChanges();
    this.itemslancamentos.NewItem();      
  }
}
