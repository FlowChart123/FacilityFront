import { Component, Input, OnInit, Output, ViewChild, EventEmitter, TemplateRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { EnderecamentoService } from 'src/app/Business/DataServices/EnderecamentoService';

import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { SeletorPlacesSearchboxComponent } from 'src/app/Pages/shared/components/seletor-places-searchbox/seletor-places-searchbox.component';
import { SeletorPlacesServiceComponent } from 'src/app/Pages/shared/components/seletor-places-service/seletor-places-service.component';
import { SeletorAutocompleteComponent } from 'src/app/Pages/pessoa/components/seletor-autocomplete/seletor-autocomplete.component';
import { EnderecamentoServicoService } from 'src/app/Business/DataServices/EnderecamentoServicoService';
import { PedidosCepsModalComponent } from 'src/app/Pages/pedido/components/pedido-ceps-modal/pedido-ceps-modal.component';


//declare var initAutocomplete:any;
declare var InitializeSearchServie: any;

export interface Address {
  name: string;
  id: number;
}

@Component({
  selector: 'app-endereco-selector-tenant-ciente',
  templateUrl: './endereco-selector-tenant-cliente.component.html',
  providers: [EnderecamentoService, EnderecamentoServicoService]
})
export class EnderecoSelectorTenantClienteComponent implements OnInit {

  @ViewChild("dropdownTipo") dropdownTipoEndereco: SeletorDropdownComponent;
  @ViewChild("dropdownUF") dropdownUF: SeletorDropdownComponent;
  @ViewChild("autoselecMunicipios") autoselecMunicipios: SeletorAutocompleteComponent;
  @ViewChild("autoselectBairros") autoselectBairros: SeletorAutocompleteComponent;
  @ViewChild("cepSeletor") cepSeletor: PedidosCepsModalComponent;

  // @ViewChild("seletorPlaces") seletorPlaces: SeletorPlacesSearchboxComponent;
  @ViewChild("seletorPlaces") seletorPlaces: SeletorPlacesServiceComponent;

  @ViewChild('inputAutoComplete') inputAutoComplete: any;
  @Output() OnRemove = new EventEmitter<any>();
  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  UltimoEnderecoPesquisado = null;

  @Input() dados: any;
  @Input() indice: number;
  modal: NgbModalRef;

  TiposEnderecos = [];
  form: FormGroup;
  estados = [];
  municipios = [];
  bairros = [];

  GetValues() {
    let cep = this.form.controls['cep'].value;
    let _cep = cep ? cep.replace('-', '') : null;
    let values;
    try {
      values = {
        cep: _cep,
        id: this.form.controls['id'].value,
        tipo: this.form.controls['tipo'].value,
        logradouro: this.form.controls['logradouro'].value,
        numero: this.form.controls['numero'].value,
        enderecoTipoId: this.dropdownTipoEndereco.GetValue().id,
        uf: this.dropdownUF.GetValue().id,
        municipioId: this.autoselecMunicipios.GetValue().id,
        bairroId: this.autoselectBairros.GetValue().id,
        complemento: this.form.controls['complemento'].value,
      }
      return values;
    }
    catch (ex) {
      return null;
    }
  }

  Validar() {
    let valid = true;
    if (this.dropdownUF.GetValue() == null) { this.dropdownUF.myControl.setErrors({ invalid: true }); valid = false }
    if (this.dropdownTipoEndereco.GetValue() == null) { this.dropdownTipoEndereco.myControl.setErrors({ invalid: true }); valid = false }
    if (this.autoselecMunicipios.GetValue() == null || this.autoselecMunicipios.GetValue() == undefined) { this.autoselecMunicipios.myControl.setErrors({ invalid: true }); valid = false }
    if (this.autoselectBairros.GetValue() == null || this.autoselectBairros.GetValue() == undefined) { this.autoselectBairros.myControl.setErrors({ invalid: true }); valid = false }
    if (!this.form.controls["logradouro"].value) this.form.controls['logradouro'].setErrors({ invalid: true });
    if (!this.form.controls["numero"].value) this.form.controls['numero'].setErrors({ invalid: true });


    // if (this.form.controls['cep'].value.length < 9) {      
    //   valid = false;
    //   this.form.controls['cep'].setErrors({ invalid: true });
    // }

    if (this.form.invalid) valid = false;
    return valid;
  }


  SelecionaCep(cep) {

    if (cep) {
      this.dropdownUF.SetValue(cep.uf);
      this.enderecamentoServicoService.GetMunicipios(cep.uf).subscribe(px => {
        let m = [];
        px.map(p => {
          m.push({ id: p.municipioId, caption: p.nomeMunicipio });
        })

        this.autoselecMunicipios.SetItems(m);
        this.autoselecMunicipios.SetValue(cep.municipioId);

        this.enderecamentoServicoService.GetBairros(cep.municipioId).subscribe(b => {
          let tmp = [];
          b.map(p => {
            tmp.push({ id: p.bairroId, caption: p.nomeBairro });
          })
          this.autoselectBairros.SetItems(tmp);
          this.autoselectBairros.SetValue(cep.bairroId);
        })
      })

      this.autoselectBairros.SetValue(cep.bairroId);
    }

    this.cepSeletor.close();
    // //console.log(cep);   
    // this.form.controls['logradouro'].setValue(cep['nomeOficial']);
    // this.form.controls['tipoLogradouro'].setValue(cep['tipoOficial']);
    // this.form.controls['cep'].setValue(cep['cep1']);
    // this.form.controls['latitude'].setValue(cep['latitude']);
    // this.form.controls['longitude'].setValue(cep['longitude']);

    // let uf = cep['uf'];
    // let city = cep['cidadeOficial'];
    // this.dropdownUF.SetValue(uf);
    // this.GetMunicipios(uf, city);

    // this.modal.close();
  }

  enderecos = [];
  FindCep() {
    let cep = this.form.controls['cep'].value;
    this.enderecamentoServicoService.GetByCep(cep).subscribe(px => {
      this.enderecos = px;
      if (px.length > 1) {
        this.cepSeletor.data = px;
        this.cepSeletor.open();
        return;
      }
      else {
        this.SelecionaCep(px[0]);
      }
    })

  }


  constructor
    (
      private enderecamentoServicoService: EnderecamentoServicoService,
      private fb: FormBuilder,
      private modalService: NgbModal,

    ) {
  }

  Initialize() {

    this.form = this.fb.group(
      {
        id: [this.dados.id],
        cep: [this.dados.cep, [Validators.min(9)]],
        tipo: [this.dados.tipo, []],
        bairroId: [this.dados.bairroId, []],
        municipioId: [this.dados.municipioId, []],
        logradouro: [this.dados.logradouro, []],
        complemento: [this.dados.complemento, []],
        numero: [this.dados.numero, []],
      }
    )
    //PIPE INICIO ESTA NO FINDCEP
    this.LoadSelects();

  }

  ngOnInit() {

  }


  OnChangeUF(ev) {
    this.GetMunicipios(ev.id);
  }
  OnChangeTipo(ev) {
    this.form.controls['tipo'].setValue(ev.id);
  }

  OnChangeMun(ev) {
    this.GetBairros(ev.id);
  }

  GetBairros(municipioId) {
    return new Promise((resolveOuter) => {
      this.enderecamentoServicoService.GetBairros(municipioId).subscribe(b => {
        let tmp = [];
        b.map(p => {
          tmp.push({ id: p.bairroId, caption: p.nomeBairro });
        })
        this.autoselectBairros.SetItems(tmp);
        if (this.dados.bairroId != null) {
          this.autoselectBairros.SetValue(this.dados.bairroId);
        }
        else {
          this.autoselectBairros.SetValue(tmp[0].id);
        }

      })
    });
  }

  GetMunicipios(uf) {
    return new Promise((resolveOuter) => {
      this.enderecamentoServicoService.GetMunicipios(uf).subscribe(px => {
        let m = [];
        px.map(p => {
          m.push({ id: p.municipioId, caption: p.nomeMunicipio });
        })

        if (m && m.length > 0) {
          this.autoselecMunicipios.SetItems(m);
          if (this.dados.municipioId != null) {
            this.autoselecMunicipios.SetValue(this.dados.municipioId);
          }
          else {
            this.autoselecMunicipios.SetValue(m[0].id);
          }

        }

        resolveOuter(true);
      });
    });
  }

  LoadSelects() {

    this.enderecamentoServicoService.GetTipos().subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.tipo, caption: x.tipo });
      });
      this.dropdownTipoEndereco.SetItems(t);
      this.dropdownTipoEndereco.SetValue(this.dados.tipo);
    });


    this.enderecamentoServicoService.GetUf().subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.uf, caption: x.uf });
      });
      this.dropdownUF.SetItems(t);
      this.dropdownUF.SetValue(this.dados.uf);
    });

    try {
      this.GetMunicipios(this.dados.uf).then(p => {
        this.autoselecMunicipios.SetValue(this.dados.municipioId);
        this.GetBairros(this.dados.municipioId).then(ba => {
          this.autoselectBairros.SetValue(this.dados.bairroId);
        })
      })
    }
    catch (e) {

    }


  }
}

