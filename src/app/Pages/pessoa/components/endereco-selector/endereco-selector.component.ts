import { Component, Input, OnInit, Output, ViewChild, EventEmitter, TemplateRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { EnderecamentoService } from 'src/app/Business/DataServices/EnderecamentoService';
import { SeletorAutocompleteComponent } from '../seletor-autocomplete/seletor-autocomplete.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { SeletorPlacesSearchboxComponent } from 'src/app/Pages/shared/components/seletor-places-searchbox/seletor-places-searchbox.component';
import { SeletorPlacesServiceComponent } from 'src/app/Pages/shared/components/seletor-places-service/seletor-places-service.component';

//declare var initAutocomplete:any;
declare var InitializeSearchServie: any;

export interface Address {
  name: string;
  id: number;
}

@Component({
  selector: 'app-endereco-selector',
  templateUrl: './endereco-selector.component.html',
  styleUrls: ['./endereco-selector.component.sass'],
  providers: [EnderecamentoService]
})
export class EnderecoSelectorComponent implements OnInit {

  @ViewChild("dropdownTipoEndereco") dropdownTipoEndereco: SeletorDropdownComponent;
  @ViewChild("dropdownUF") dropdownUF: SeletorDropdownComponent;
  @ViewChild("autoselecMunicipios") autoselecMunicipios: SeletorAutocompleteComponent;
  @ViewChild("autoselectBairros") autoselectBairros: SeletorAutocompleteComponent;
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
    let values = {
      cep: _cep,
      tipo: this.form.controls['tipoLogradouro'].value,
      logradouro: this.form.controls['logradouro'].value,
      numero: this.form.controls['numero'].value,
      enderecoTipoId: this.dropdownTipoEndereco.GetValue().id,
      uf: this.dropdownUF.GetValue().id,
      municipioId: this.autoselecMunicipios.GetValue().id,
      bairroId: this.autoselectBairros.GetValue().id,
      latitude: this.form.controls['latitude'].value,
      longitude: this.form.controls['longitude'].value,
      complemento: this.form.controls['complemento'].value,
    }
    return values;
  }

  Validar() {
    let valid = true;
    if (this.dropdownUF.GetValue() == null) { this.dropdownUF.myControl.setErrors({ invalid: true }); valid = false }
    if (this.dropdownTipoEndereco.GetValue() == null) { this.dropdownTipoEndereco.myControl.setErrors({ invalid: true }); valid = false }
    if (this.autoselecMunicipios.GetValue() == null || this.autoselecMunicipios.GetValue() == undefined) { this.autoselecMunicipios.myControl.setErrors({ invalid: true }); valid = false }
    if (this.autoselectBairros.GetValue() == null || this.autoselectBairros.GetValue() == undefined) { this.autoselectBairros.myControl.setErrors({ invalid: true }); valid = false }

    if (this.form.controls['cep'].value.length < 9) {
      valid = false;
      this.form.controls['cep'].setErrors({ invalid: true });
    }
    if (this.form.invalid) valid = false;
    return valid;
  }


  SelecionaCep(cep) {

    //console.log(cep);   
    this.form.controls['logradouro'].setValue(cep['nomeOficial']);
    this.form.controls['tipoLogradouro'].setValue(cep['tipoOficial']);
    this.form.controls['cep'].setValue(cep['cep1']);
    this.form.controls['latitude'].setValue(cep['latitude']);
    this.form.controls['longitude'].setValue(cep['longitude']);

    let uf = cep['uf'];
    let city = cep['cidadeOficial'];
    this.dropdownUF.SetValue(uf);
    this.GetMunicipios(uf, city);

    this.modal.close();
  }

  lista_ceps = [];
  FindCep() {
    let cep = this.form.controls['cep'].value;
    this.enderecamentoService.FindCep(cep).subscribe(px => {
      this.lista_ceps = px;
      if (px.length > 1) {
        this.OpenModalCep();
        return;
      }
      else {
        this.SelecionaCep(px[0]);
      }
    })

  }


  constructor
    (private enderecamentoService: EnderecamentoService, private fb: FormBuilder,
      private modalService: NgbModal
    ) {
  }

  Initialize() {
    this.form = this.fb.group(
      {
        cep: [this.dados.cep, [Validators.required, Validators.min(9)]],
        tipoLogradouro: [this.dados.tipo, [Validators.required]],
        logradouro: [this.dados.logradouro, [Validators.required]],
        complemento: [this.dados.complemento, []],
        numero: [this.dados.numero, [Validators.required]],
        latitude: [this.dados.latitude, []],
        longitude: [this.dados.longitude, []],
      }
    )
    //PIPE INICIO ESTA NO FINDCEP
    this.LoadSelects();

  }

  ngOnInit() {
    this.Initialize();
  }



  DeleteEndereco() {
    this.OnRemove.emit();
  }

  OnChangeUF(ev) {
    this.GetMunicipios(ev.id);
  }
  OnChangeMun(ev) {
    this.GetBairros(ev.id, null);
  }

  GetBairros(municipioId, inicialId = null) {
    this.enderecamentoService.ListBairros(municipioId).subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.id, caption: x.nome });
      });
      this.bairros = t;
      this.autoselectBairros.SetItems(t);
      this.autoselectBairros.SetValue(this.dados.bairroId);

      if (inicialId != null) {
        let item = this.bairros.filter(p => {
          return p.id == inicialId;
        });

        let ci = '';
        if (item && item.length > 0) {
          ci = item[0]['id'];
        }
        this.autoselectBairros.SetValue(ci);
      }
    });

  }

  GetMunicipios(uf, city = null, idCity = null, idbairro = null) {
    this.enderecamentoService.ListMunicipios(uf).subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.id, caption: x.nome });
      });
      this.municipios = t;
      this.autoselecMunicipios.SetItems(t);
      this.autoselecMunicipios.SetValue(this.dados.municipioId);

      var bairroSel = null;
      if (this.dados.bairroId) {
        bairroSel = this.dados.bairroId;
      }
      else {
        if (t.length > 0)
          bairroSel = t[0].id;
      }

      if (city != null) {
        let item = null;
        try {
          item = this.municipios.filter(p => {
            return p.caption.toLowerCase() == city.toLowerCase();
          });
        }
        catch (e) { }

        let ci = '';
        if (item && item.length > 0) {
          ci = item[0]['id'];
        }
        this.autoselecMunicipios.SetValue(ci);
      }

      if (idCity != null) {
        let item = this.municipios.filter(p => {
          return p.id == idCity;
        });
        let ci = '';
        if (item && item.length > 0) {
          ci = item[0]['id'];
        }
        //aqui vai pegar os bairros da localidade, com o bairro já setado
        this.autoselecMunicipios.SetValue(ci);
        this.GetBairros(idCity, idbairro);
      }
      else {
        //neste caso vai pegar os bairros da localidade
        if (this.dados.municipioId) {
          this.GetBairros(this.dados.municipioId, bairroSel);
        }
        else {
          this.GetBairros(this.municipios[0].id, bairroSel);
        }

      }
    });
  }

  LoadSelects() {

    this.enderecamentoService.ListUF().subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.uf, caption: x.nome });
      });

      this.estados = t;
      this.dropdownUF.SetItems(t);

      var estadoSel = null;

      if (this.dados.uf) {
        this.dropdownUF.SetValue(this.dados.uf);
        estadoSel = this.dados.uf;
      }
      else {
        estadoSel = this.estados[0].id;
      }
      this.GetMunicipios(estadoSel, this.dados.municipioId);



    });

    this.enderecamentoService.ListTiposEndereco().subscribe(px => {
      let t = [];
      px.forEach(x => {
        t.push({ id: x.id, caption: x.descricao });
      });
      this.TiposEnderecos = t;
      this.dropdownTipoEndereco.SetItems(this.TiposEnderecos);
      this.dropdownTipoEndereco.SetValue(this.dados.enderecoTipoId);
    });
  }

  OpenModalCep() {
    this.modal = this.modalService.open(this.content, {
      size: 'lg',
      windowClass: 'modal-primary modal-large'
    });
  }

  CheckGoogle() {
    // console.log(this.autoselecMunicipios.GetValue());
    // console.log(this.autoselectBairros.GetValue());
    // console.log(this.dropdownUF.GetValue());
    // console.log(this.form.value);

    this.UltimoEnderecoPesquisado = null;
    this.seletorPlaces.open();
    setTimeout(() => {
      //initAutocomplete();
      InitializeSearchServie();
    }, 100);

    // let vr = this.form.value;
    // let e = vr.tipoLogradouro + " " + vr.logradouro + ", " + vr.numero + ' - ' + this.autoselecMunicipios.GetValue().caption + ' - ' + this.dropdownUF.GetValue().id;

    // this.enderecamentoService.GetGoogleAddress(e).subscribe(px=>{
    //   //console.log("Endereco encontrado:",px);
    //   this.form.controls['latitude'].setValue(px.latitude);
    //   this.form.controls['longitude'].setValue(px.longitude);
    // })
  }

  GoogleAddressFound(obj) {
    if (obj && obj.uf != null) {

      this.UltimoEnderecoPesquisado = '';
      this.dropdownUF.SetValue(obj.uf);
      this.GetMunicipios(obj.uf, null, obj.municipioId, obj.bairroId);

      this.form.controls['logradouro'].setValue(obj.logradouro);
      this.form.controls['cep'].setValue(obj.cep);
      this.form.controls['latitude'].setValue(obj.lat);
      this.form.controls['longitude'].setValue(obj.lon);
      this.form.controls['numero'].setValue(obj.numero);

      this.UltimoEnderecoPesquisado = obj.formatted;
    }
    this.seletorPlaces.close();
  }
}

