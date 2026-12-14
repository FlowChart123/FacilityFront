import { formatDate } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CodigoBarraService } from 'src/app/Business/DataServices/CodigoBarraService';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';

@Component({
  selector: 'app-produto-embalagens-tnt-modal-content', 
  templateUrl: './produto-embalagens-tnt-modal-content.component.html',
})
export class ProdutoEmbalagensTntModalContentComponent implements OnInit {

  @Output() OnInitialize = new EventEmitter<any>();  
  form: FormGroup;
  model: any;
  edit = false;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private genericList: GenericListService,
    private changer: ChangeDetectorRef,
    private codigoBarraService: CodigoBarraService
  ) { }

  ngOnInit(): void {
    this.OnInitialize.emit(this);
    this.LoadSelects();
    //this.getNewForm(0);
  }

  SetData(model,produtoId) {
    if (!model) {
      this.getNewForm(produtoId);
    }
    else {
      this.model = model;    
    }

    this.buildForm();
  }

  getNewForm(pid) {
    this.model = {
      id: null,
      produtoId: pid,
      codigoDeBarra: null,
      codigoBarrasId: null,
      fator: null,
      unidadeMedida: null,
    };

    this.buildForm();
  }

  buildForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          produtoId: [this.model.produtoId],
          codigoDeBarra: [this.model.codigoDeBarra, [Validators.required]],
          codigoBarraId: [this.model.codigoBarraId, [Validators.required]],
          fator: [this.model.fator],
          unidadeMedida: [this.model.unidadeMedida],
        });
  }

  Confirm() {

  }

  onSubmit() {

  }

 VerificarCodigoBarras() {  
    var vr = this.form.controls['codigoDeBarra'].value;
    this.codigoBarraService.LoadByValue(vr).subscribe(px => {
      if (px == null) {
        alert('Codigo de barras não localizado!');
        this.form.controls['codigoDeBarra'].setValue(null);
        this.form.controls['codigoBarraId'].setValue(null);
      }
      else {
        let o = px as any;        
        this.form.controls['codigoDeBarra'].setValue(vr);
        this.form.controls['codigoBarraId'].setValue(o.id);
      }
    })
  }

  LoadSelects() {
   
  }
}
