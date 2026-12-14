import { formatDate } from '@angular/common';
import { Component, Input, OnInit, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { PessoaJuridica } from 'src/app/Business/Models/pessoaJuridica';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

declare var $: any;

@Component({
  selector: 'app-pessoa-juridica-complementos',
  templateUrl: './pessoa-juridica-complementos.component.html',
  styleUrls: ['./pessoa-juridica-complementos.component.sass']
})
export class PessoaJuridicaComplementosComponent implements OnInit {



  @Input() submitted = false;
  @Input() form: FormGroup;
  @Input() model: any;

  @Output() OnCancel = new EventEmitter<any>();
  @Output() OnSave = new EventEmitter<any>();
  @ViewChild('juridicaFormElement') juridicaFormElement: NgForm;



  constructor(
    private pessoaService: PessoaService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private genericLists: GenericListService,
    private notifier: NotificationService
  ) { }



  ngOnInit(): void {

  }

  Clear() {
    this.submitted = false;
    for (const key in this.form.controls) {
      this.form.get(key).clearValidators();
      this.form.get(key).updateValueAndValidity();
    }
  }
  

  onSubmit() {
    //ira fazer aqui mesmo no formulário
    this.submitted = true;
    //if (this.form.invalid) return;
    let vr = this.form.value;
    vr.id = this.model.id;

    // this.pessoaService.UpdateComplementosJuridica(vr).subscribe(p=>{
    //   this.notifier.openToast('Informações salvas com sucesso!',"Confirmado!","success");
    // });

    let tmp = {
      form: vr,
      formBase: this.form,
      tipo: 'juridica'
    }
    //irá validar no parent!.
    this.OnSave.emit(tmp);
  }
  formatCnpjCpf(value) {
    const cnpjCpf = value.replace(/\D/g, '');

    if (cnpjCpf.length === 11) {
      return cnpjCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, "\$1.\$2.\$3-\$4");
    }

    return cnpjCpf.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/g, "\$1.\$2.\$3/\$4-\$5");
  }
}
