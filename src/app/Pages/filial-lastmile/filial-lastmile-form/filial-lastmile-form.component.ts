import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { FilialLastmileService } from 'src/app/Business/DataServices/FilialLastmileService';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';


const now = new Date();

@Component({
  selector: 'app-filial-lastmile-form',
  templateUrl: './filial-lastmile-form.component.html',
  providers: [FilialLastmileService, GenericListService, TenantService,],

})
export class FilialLastmileFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("dropdownEstado") dropdownEstado: SeletorDropdownComponent;
  @ViewChild("dropdownEstado2") dropdownEstado2: SeletorDropdownComponent;
  @ViewChild("dropdownMunicipio") dropdownMunicipio: SeletorDropdownComponent;
  @ViewChild("dropdownMunicipio2") dropdownMunicipio2: SeletorDropdownComponent;
  @ViewChild("pessoaSearch") pessoaSearch: PessoaSearchModalComponent;
  @ViewChild("dropdownBairro") dropdownBairro: SeletorDropdownComponent;
  @ViewChild("dropdownBairro2") dropdownBairro2: SeletorDropdownComponent;
  @ViewChild("dropdownTipoCadastro") dropdownTipoCadastro: SeletorDropdownComponent;

  _pessoaNome = '';

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  loading = false;
  tipocadastro = 0;

  selEstados = [];
  selMunicipios = [];
  selBairros = [];
  

  constructor(
    private principalsService: FilialLastmileService,
    private genericService: GenericListService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private notifier: NotificationService,
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'FILIAL LASTMILE';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'FILIAL LASTMILE';
      this.editMode = false;
      this._get_newModel();
    }



  }

  createForm() {


    let fi = localStorage.getItem('filial-selecionada');
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          cepInicial: [this.model.cepInicial, [Validators.required]],
          cepFinal: [this.model.cepFinal, [Validators.required]],
          filialId: [fi],
          municipioId: [this.model.municipioId],
          bairroId: [this.model.bairroId],
          estadoId: [this.model.estadoId],
          transferencia: [this.model.transferencia],
          pessoaId: [this.model.pessoaId, [Validators.required]]
        }
      )
    this.LoadSelects();


  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      id: null,
      cepInicial: '',
      cepFinal: '',
      filialId: '',
      municipioId: '',
      bairroId: '',
      estadoId: '',
      transferencia: '',
      pessoaId: ''
    };

    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      if (p.bairroId!=null) this.tipocadastro=2;            
      if (p.municipioId!=null) this.tipocadastro=1;      
      if (p.estadoId!=null) this.tipocadastro=0;
      
      this.model = p;
      this.createForm();
    })

  }

  ResetForm() {
    this.model = null;
    this.mode = 'zero';
  }

  Back() {
    this.ResetForm();
    this.form = null;
    var res = {
      mode: 'back',
      result: '---'
    }
    this.OnCallBack.emit(res);
  }

  SaveEnd() {
    this.submitted = true;
    if (this.form.invalid) return;
    var vr = this.form.value;
    vr.municipioId = null;
    vr.estadoId = null;
    vr.bairroId = null;


    var updater = new Promise((resolve, reject) => {
      if (this.tipocadastro == 0) {
        this.selEstados.map(v => {
          vr.estadoId = v;
          this.principalsService.InsertOrUpdate(vr).subscribe(p => {
          });
        })
      }
      if (this.tipocadastro == 1) {
        this.selMunicipios.map(v => {
          vr.municipioId = v;          
          this.principalsService.InsertOrUpdate(vr).subscribe(p => {
          });
        })
      }

      if (this.tipocadastro == 2) {
        this.selBairros.map(v => {
          vr.bairroId = v;
          this.principalsService.InsertOrUpdate(vr).subscribe(p => {
          });
        })
      }
      resolve(true);
    });

    updater.then(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      this.Back();
    })
  }

  LoadBairros(municipioid) {
    if (municipioid != null) {
      this.genericService.ListBairros(municipioid).subscribe(px => {
        let tmp = [];
        // if (this.tipocadastro==2){
        //    tmp = [{ id: 0, caption: 'Não selecionar bairro' }];
        // }

        px.map(p => {
          tmp.push({ id: p.id, caption: p.nome });
        });
        this.dropdownBairro.SetItems(tmp);
        this.dropdownBairro2.SetItems(tmp);
        if (this.model.bairroId) {
          try {
            this.dropdownBairro.SetValue(this.model.bairroId);
          }
          catch (e) {

          }
        } else {
          this.dropdownBairro.SetValue(tmp[0].id);
        }

        if (this.model.bairroId) {
          //this.dropdownBairro2.SetValues([tmp[0].id]);
        }

        
      });
    }
    else {
      let tmp = [];
      // if (this.tipocadastro==2) {
      //  tmp = [{ id: 0, caption: 'Não selecionar bairro' }];
      // }

      this.dropdownBairro.SetItems(tmp);
      this.dropdownBairro2.SetItems(tmp);
      this.dropdownBairro.SetValue(0);
    }
  }

  LoadMunicipios(uf) {
    this.loading = true;
    this.genericService.ListMunicipios(uf).subscribe(px => {

      let tmp = [];
      // if ( this.tipocadastro==1) {
      //   tmp = [{ id: 0, caption: 'Não selecionar município' }];
      // }

      px.map(p => {
        tmp.push({ id: p.id, caption: p.nome });
      });
      this.loading = false;
      let mid = 0;
      setTimeout(() => {
        this.dropdownMunicipio.SetItems(tmp);
        this.dropdownMunicipio2.SetItems(tmp);
        if (this.model.municipio) {
          mid = this.model.municipio.id;
          this.dropdownMunicipio.SetValue(this.model.municipio.id);
        }
        else {
          this.form.controls['municipioId'].setValue(tmp[0].id);
          this.dropdownMunicipio.SetValue(tmp[0].id);
        }


        if (this.model.municipioId) {
          //this.dropdownMunicipio2.SetValues([tmp[0].id]);
        }


        this.LoadBairros(mid);
      }, 100);
    })
  }

  LoadSelects() {


    this.genericService.ListEstados().subscribe(px => {
      let tmp = [];      
      px.map(p => {
        tmp.push({ id: p.uf, caption: p.nome, idd: p.id });
      });
      setTimeout(() => {
        this.dropdownEstado.SetItems(tmp);
        this.dropdownEstado2.SetItems(tmp);
        let sid = 0;
        let uf = tmp[0].id;
        if (this.model.estadoId) {
          uf = this.model.estado.uf;
          sid = this.model.estado.id;
        }
        else {
          sid = tmp[0].idd;
        }        
        this.form.controls['estadoId'].setValue(sid);
        this.dropdownEstado.SetValue(uf);
        
        if (this.model.estadoId) {
          //this.dropdownEstado2.SetValues([sid]);
        }

        this.LoadMunicipios(uf);



      }, 500);
    })

    if (this.model.pessoa) {
      this._pessoaNome = this.model.pessoa.nome;
    }

    setTimeout(() => {
      let tmp = [{ id: 0, caption: 'Estado' },
      { id: 1, caption: 'Município' },
      { id: 2, caption: 'Bairro' }
      ];
      this.dropdownTipoCadastro.SetItems(tmp);
      this.dropdownTipoCadastro.SetValue(0);

    }, 500);

  }


  ChangeDropdown(tipo, evt) {    
    if (tipo == 'estados') {
      //this.form.controls['estadoId'].setValue(evt.idd);
      this.selEstados = [];
      this.selMunicipios = [];
      this.selBairros = [];

      if (this.tipocadastro == 0) {
        evt.map(k => {
          this.selEstados.push(k.idd);
        })
      }
      if (this.tipocadastro == 1) {
        this.LoadMunicipios(evt.id);
        this.dropdownBairro.SetItems([]);
        this.dropdownBairro2.SetItems([]);
      }
    }
    else if (tipo == 'municipio') {
      this.dropdownBairro2.SetItems([]);
      //this.form.controls['municipioId'].setValue(evt.id);
      if (this.tipocadastro == 1) {
        this.selMunicipios=[];
        evt.map(k => {
          this.selMunicipios.push(k.id);
        })        
      }
      if (this.tipocadastro == 2) {
        this.LoadBairros(evt.id);
      }
    }
    else if (tipo == 'bairro') {
      if (this.tipocadastro == 2) {
        //this.form.controls['bairroId'].setValue(evt.id);     
        this.selBairros=[];     
        evt.map(px => {
          this.selBairros.push(px.id);
        })
      }
    }
    else if (tipo == 'tipoCadastro') {
      this.tipocadastro = evt.id;
    }  
  }

  OpenSearchPessoa() {
    this.pessoaSearch.open();
  }

  GetProperty(d) {
    return this._pessoaNome;
  }

  ModalSelected(evt) {
    this._pessoaNome = evt.nome;
    this.form.controls["pessoaId"].setValue(evt.id);
  }


}


