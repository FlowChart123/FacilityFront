import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';

 
@Component({
  selector: 'app-transportador-form-dados',
  templateUrl: './transportador-form-dados.component.html',
  styleUrls: ['./transportador-form-dados.component.sass'],
  providers: [GenericListService, TransportadorTntService]
})
export class TransportadorFormDadosComponent implements OnInit, AfterViewInit {

  submitted = false;
  form: FormGroup;

  @Output() OnCancel = new EventEmitter<any>();
  @Output() OnSave = new EventEmitter<any>();
  @ViewChild("dropdownRntrc") dropdownRntrc: SeletorDropdownComponent;
  @ViewChild("dropdownTipoConta") dropdownTipoConta: SeletorDropdownComponent;
  @ViewChild("formTransportador") formTransportador: NgForm;

  
  protected _model: any;

  public get model(): any {
    return this._model;
  }
  public set model(vr: any) {
    this._model = vr;            
    this.buildForm();
    this.LoadSelects();    
  }


  ngAfterViewInit(): void {
    setTimeout(() => {     
      this.changer.detectChanges();       
    }, 1000);
    
  }


  buildForm() {


    let v1 = this.model && this.model.transportador && this.model.transportador.rntrcValidade ? this.model.transportador.rntrcValidade : '';
    let v2 = new Date(v1);
    let valDate = v2.toISOString().split('T')[0];

    let veriDate = new Date().toISOString().split('T')[0];
    if (this.model && this.model.transportador && this.model.transportador.dataVerificacao) {
      let v3 = this.model.transportador.dataVerificacao;
      let v4 = new Date(v3);
      veriDate = v4.toISOString().split('T')[0];
    }

    this.form = this.fb.group
      (
        {
          transportadorTntId: [this.model.id, []],                    
          rntrc: [this.model && this.model.transportador && this.model.transportador.rntrc ? this.model.transportador.rntrc : '', [Validators.required]],
          rntrcValidade: [valDate, [Validators.required]],
          dataVerificacao: [veriDate, [Validators.required]],
          tipoRntcId: [this.model && this.model.transportador && this.model.transportador.tipoRntrcId ? this.model.transportador.tipoRntrcId : null, [Validators.required]],
          tipoContaId: [this.model && this.model.tipoContaId ? this.model.tipoContaId : null, []],
          chavePix: [this.model && this.model.chavePix ? this.model.chavePix : '', []],
          banco: [this.model && this.model.banco ? this.model.banco : '', []],
          agencia: [this.model && this.model.agencia ? this.model.agencia : '', []],
          agencidaDigito: [this.model && this.model.agencidaDigito ? this.model.agencidaDigito : '', []],
          conta: [this.model && this.model.conta ? this.model.conta : '', []],
          contaDigito: [this.model && this.model.contaDigito ? this.model.contaDigito : '', []],
          cnpjCpfFavorecido: [this.model && this.model.cnpjCpfFavorecido ? this.model.cnpjCpfFavorecido : '', []],
          nomeFavorecido: [this.model && this.model.nomeFavorecido ? this.model.nomeFavorecido : '', []],
        });


    // if (this.model != null) {
    //   setTimeout(() => {
    //     $('#sleCnpj').mask('00.000.000/0000-00', { reverse: true });
    //   }, 500);
    // }

  }



  constructor(private fb: FormBuilder,
    private serviceGen: GenericListService,
    private principalService: TransportadorTntService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef
  ) { }

  ngOnInit(): void {


  }

  

  RaiseForm()
  {       
    this.formTransportador.ngSubmit.emit();
  }

  onSubmit() {   

    this.submitted = true;
    if (this.form.invalid) return;
    var vr = this.form.value;        
    var nel={
      transportador:vr,
      transportadorTnt:vr,
      transportadorId:this.model.transportador.id,
      transportadorTntId:vr.transportadorTntId
    }    

    this.principalService.Update(nel).subscribe(p => {
      this.OnSave.emit(p);
    });
  }

  Cancel() {
    this.submitted = false;
    this.form.reset();
    this.form.setErrors(null);
  }

  ChangeDropdown(qual, evento) {
    console.log(evento);
    if (qual == 'tiporntc') {
      this.form.controls["tipoRntcId"].setValue(evento.id);
    }
    else if (qual=='tipoconta')
    {
      console.log(evento);
      this.form.controls["tipoContaId"].setValue(evento.id);
    }
  }

  LoadSelects() {

    this.serviceGen.TiposRntrc().subscribe(px => {
      let tiposrntrc = [];
      px.forEach(p => {
        tiposrntrc.push({ id: p.id, caption: p.codigo + ' - ' + p.descricao });
      });
      this.dropdownRntrc.SetItems(tiposrntrc);
      if (this.model && this.model.transportador && this.model.transportador.tipoRntrcId) {
        this.dropdownRntrc.SetValue(this.model.transportador.tipoRntrcId);
      }
    });

    this.serviceGen.TiposConta().subscribe(px => {
      let tiposconta = [];
      px.forEach(p => {
        tiposconta.push({ id: p.id, caption: p.nome });
      });
      this.dropdownTipoConta.SetItems(tiposconta);
      if (this.model && this.model.tipoContaId) {
        this.dropdownTipoConta.SetValue(this.model.tipoContaId);
      }
    });

  }

}

