import { ChangeDetectorRef, Component, Input, OnInit, QueryList , ViewChild, ViewChildren } from '@angular/core';
import {  FormBuilder } from '@angular/forms';
import { SupplementService } from 'src/app/Business/DataServices/SupplementService';
import { EnderecoSelectorComponent } from '../endereco-selector/endereco-selector.component';
import { SeletorAutocompleteComponent } from '../seletor-autocomplete/seletor-autocomplete.component';

@Component({
  selector: 'app-pessoa-enderecos',
  templateUrl: './pessoa-enderecos.component.html',
  styleUrls: ['./pessoa-enderecos.component.sass']
})
export class PessoaEnderecosComponent implements OnInit {

  @ViewChildren(EnderecoSelectorComponent) children?: QueryList<EnderecoSelectorComponent>;
  @ViewChild('localizador') localizador: SeletorAutocompleteComponent;  
  private _listaEntrada: any[] = [];

  @Input() set ListaEntrada(value: any[]) {
    this._listaEntrada = value;
    this.Enderecos = [];
    this.ParseEnderecos();
  }

  get ListaEntrada(): any[] {
    return this._listaEntrada;
  }

  Enderecos = [];

  constructor(
    private fb: FormBuilder,
    private changer: ChangeDetectorRef,    
    private supplementService: SupplementService) { }


  GetEnderecosStatus() {
    let lista = [];
    let valido = true;
    this.changer.detectChanges();
    this.children.forEach(p => {
      if (p.Validar() == false) valido = false;
      lista.push(p.GetValues());
    });
    let tmp = {
      status: valido,
      enderecos: lista
    }    
    return tmp;
  }
  ngOnInit(): void {

  }


  ParseEnderecos() {    
    if (this.ListaEntrada && this.ListaEntrada.length > 0) {
      this.ListaEntrada.forEach(p => {                
        let item = {
          cep: p.endereco.cep,
          enderecoTipoId: p.enderecoTipoId,
          pessoaId: p.pessoaId,
          enderecoId: p.enderecoId,
          tipo: p.endereco.tipo,
          logradouro: p.endereco.logradouro,
          numero: p.endereco.numero,
          municipioId: p.endereco.municipioId,
          uf: p.endereco.uf,
          bairroId:p.endereco.bairroId,
          latitude:p.endereco.latitude,
          longitude:p.endereco.longitude,
          complemento: p.endereco.complemento
        }
        this.Enderecos.push(item);
      });
    }
    if (!this.ListaEntrada  || this.ListaEntrada.length==0)
    {
      // INICIALIZA UM PELO MENOS
      // this.AddEndereco();
    }

  }

  AddEndereco() {
    let item = {
      cep: '',
      enderecoTipoId: '',
      pessoaId: '',
      enderecoId: '',
      tipo: null,
      logradouro: '',
      numero: '',
      municipioId: null,
      uf: '',
      bairroId: null,
      latitude: '',
      longitude: '',
      complemento:''
    }

    this.Enderecos.push(item);
  }
  DeleteEndereco(Index: number) {
    this.Enderecos.splice(Index, 1);
  }    

}
