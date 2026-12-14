import { formatDate } from '@angular/common';
import { Component, Input, OnInit, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { Pessoa } from 'src/app/Business/Models/pessoa';
import { PessoaFisica } from 'src/app/Business/Models/pessoaFisica';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

import { EnderecamentoService } from 'src/app/Business/DataServices/EnderecamentoService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


declare var $: any;

@Component({
  selector: 'app-pessoa-fisica-complementos',
  templateUrl: './pessoa-fisica-complementos.component.html',
  styleUrls: ['./pessoa-fisica-complementos.component.sass']
})
export class PessoaFisicaComplementosComponent implements OnInit {


  @Input() submitted = false;
  @Input() form: FormGroup;
  @Input() model: any;

  @Output() OnCancel = new EventEmitter<any>();
  @Output() OnSave = new EventEmitter<any>();
  @ViewChild("dropdownEmissaoUF") dropdownEmissaoUF: SeletorDropdownComponent;
  @ViewChild("dropdownEmissaoMunicipio") dropdownEmissaoMunicipio: SeletorDropdownComponent;

  @ViewChild("dropdownNascimentoUF") dropdownNascimentoUF: SeletorDropdownComponent;
  @ViewChild("dropdownNascimentoMunicipio") dropdownNascimentoMunicipio: SeletorDropdownComponent;



  constructor(
    private pessoaService: PessoaService,
    private notifier: NotificationService,
    private enderecamentoService: EnderecamentoService
  ) { }

  ngOnInit(): void {
    //this.LoadSelects();
  }

  Clear() {
    this.submitted = false;
    for (const key in this.form.controls) {
      this.form.get(key).clearValidators();
      this.form.get(key).updateValueAndValidity();
    }
    this.form.controls['pessoaFisica'].reset();
  }


  GetValues() {
    let tmp = {
      rgEmissaoUf: this.dropdownEmissaoUF.GetValue().id,
      rgEmissaoMunicipio: this.dropdownEmissaoMunicipio.GetValue().caption,
      nascimentoUf: this.dropdownNascimentoUF.GetValue().id,
      nascimentoMunicipio: this.dropdownNascimentoMunicipio.GetValue().caption
    }
    return tmp;
  }

  ChangeDropdown(qual, evento) {    
    if (qual == 'EmissaoUF') {
      this.GetMunicipiosEmissaoUF(evento.id);
      this.form['controls'].pessoaFisica['controls'].pessoaFisicaComplemento['controls'].rgEmissaoUf.patchValue(evento.id);     
    }
    else if (qual == 'EmissaoMunicipio') {            
      this.form['controls'].pessoaFisica['controls'].pessoaFisicaComplemento['controls'].rgEmissaoMunicipio.patchValue(evento.id.toString());     

    }
    else if (qual == 'NascimentoUF') {
      this.GetMunicipiosNascimentoUF(evento.id);
      this.form['controls'].pessoaFisica['controls'].pessoaFisicaComplemento['controls'].nascimentoUf.patchValue(evento.id);           
    }
    else if (qual == 'NascimentoMunicipio') {
      this.form['controls'].pessoaFisica['controls'].pessoaFisicaComplemento['controls'].nascimentoMunicipio.patchValue(evento.id.toString());           
    }
  }

  GetMunicipiosEmissaoUF(uf, city = null) {
    this.enderecamentoService.ListMunicipios(uf).subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.id, caption: x.nome });
      });

      this.dropdownEmissaoMunicipio.SetItems(t);
      if (city == null) city = this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoMunicipio;

      if (city != null) {
        let item = t.filter(p => {
          return p.id == city;
        });

        let ci = '';
        if (item && item.length > 0) {
          ci = item[0]['id'];
        }
        this.dropdownEmissaoMunicipio.SetValue(ci);
      }
    });
  }

  GetMunicipiosNascimentoUF(uf, city = null) {
    this.enderecamentoService.ListMunicipios(uf).subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.id, caption: x.nome });
      });

      this.dropdownNascimentoMunicipio.SetItems(t);
      if (city == null) city = this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoMunicipio;

      if (city != null) {
        let item = t.filter(p => {
          return p.id == city;
        });
        let ci = '';
        if (item && item.length > 0) {
          ci = item[0]['id'];
        }
        this.dropdownNascimentoMunicipio.SetValue(ci);
      }
    });
  }


  LoadSelects() {

    setTimeout(() => {
      this.enderecamentoService.ListUF().subscribe(px => {
        let t = [];
        px.forEach(x => {
          t.push({ id: x.uf, caption: x.nome });
        });              
        this.dropdownEmissaoUF.SetItems(t);
        this.dropdownNascimentoUF.SetItems(t);
  
        if (this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoUf) {
          this.dropdownEmissaoUF.SetValue(this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoUf);
          this.GetMunicipiosEmissaoUF(this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoUf,this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoMunicipio );
        }
  
        if (this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoUf) {
          this.dropdownNascimentoUF.SetValue(this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoUf);
          this.GetMunicipiosNascimentoUF(this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoUf, this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoMunicipio);
        }
      });
    }, 500);    
  }

  formatCnpjCpf(value) {
    const cnpjCpf = value.replace(/\D/g, '');

    if (cnpjCpf.length === 11) {
      return cnpjCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, "\$1.\$2.\$3-\$4");
    }

    return cnpjCpf.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/g, "\$1.\$2.\$3/\$4-\$5");
  }
}
