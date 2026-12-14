import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { CepService } from 'src/app/Business/DataServices/CepService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';

const now = new Date();

@Component({
  selector: 'app-cep-form',
  templateUrl: './cep-form.component.html',
  providers: [CepService, GenericListService, TenantService],

})
export class CepFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("dropdownTenants") dropdownTenants: SeletorDropdownComponent;
  @ViewChild("dropdownUF") dropdownUF: SeletorDropdownComponent;
  @ViewChild("dropdownMun") dropdownMun: SeletorDropdownComponent;
  @ViewChild("dropdownBairro") dropdownBairro: SeletorDropdownComponent;
  @ViewChild("dropdownCep") dropdownCep: SeletorDropdownComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;

  constructor(
    private principalsService: CepService,    
    private fb: FormBuilder,  
    private genericLists: GenericListService,
    private changer: ChangeDetectorRef,
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {
    this.LoadSelects();
    this.Initialize();
  }

  Initialize() {            
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'Logradouros';
      this.editMode = true;      
      this._get_record(this.model.id)
    }
    else {      
      this.title = 'Logradouros';
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          cep: [this.model.cep1],
          tenantId: [this.model.tenantId, [Validators.required]],
          descricao: [this.model.descricao, [Validators.required]],
          altura:[''],
          largura:[''],
          comprimento:[''],
          peso:[''],
          codMun:[this.model.codMun],
          bairroId:[this.model.bairroId],
          bairro1Oficial:[this.model.bairro1Oficial],          
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }


  _get_newModel() {
    var ln = {
      Cep1: null,
      NomeOficial: '',
      altura:'',
      largura:'',
      comprimento:'',
      peso:'',
      cep:''
    } as any;
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {    
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {      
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



  LoadSelects() {
    // setTimeout(() => {            
    //     this.changer.detectChanges();    
    //     this.tenantService.List().subscribe(p=>{
    //       let tmp=[];      
    //       p.map(e=> {
    //         tmp.push({id:e.id,caption:e.nome});
    //       });      
    //       this.dropdownTenants.SetItems(tmp);
    //       this.dropdownTenants.SetValue(this.model.tenantId);
    //     });
    // }, 10);

    setTimeout(() => {
      this.changer.detectChanges();
      this.genericLists.UFDistintas().subscribe(p => {
        let tmp = [];
        p.map(e => {
          tmp.push({ id: e.uf, caption: e.uf });
        });
        this.dropdownUF.SetItems(tmp);
        if (tmp.length > 0) {
          this.dropdownUF.SetValue(tmp[0].id);
          this.GetMunicipios(tmp[0].id);
        }
      });


    }, 300);
  }

  GetMunicipios(uf) {
    this.dropdownBairro.SetItems([]);
    this.dropdownCep.SetItems([]);

    this.genericLists.MunDistintos(uf).subscribe(p => {
    
      let tmp = [];
      p.map(e => {
        tmp.push({ id: e.id, caption: e.municipioNome });
      });
      this.dropdownMun.SetItems(tmp);
      if (tmp.length > 0) {
        this.dropdownMun.SetValue(tmp[0].id);
        this.GetBairros(tmp[0].id);
      }
    });
  }

  GetBairros(munId) {
    this.dropdownCep.SetItems([]);
    this.genericLists.BairrosDistintos(munId).subscribe(p => {
      
      let tmp = [];
      p.map(e => {
        tmp.push({ id: e.id, caption: e.nome });
      });
      this.dropdownBairro.SetItems(tmp);
      if (tmp.length > 0)
      {
        this.dropdownBairro.SetValue(tmp[0].id);
        this.GetCeps(tmp[0].id);
      }
    });
  }

  GetCeps(bid) {
    this.genericLists.CepsPorBairro(bid).subscribe(p => {
      
      let tmp = [];
      p.map(e => {
        tmp.push({ id: e.cep, caption: e.cep });
      });
      this.dropdownCep.SetItems(tmp);
      if (tmp.length > 0)
        this.dropdownCep.SetValue(tmp[0].id);
    });
  }


  ChangeDropdown(tipo, evt) {
    if (tipo == 'uf') {
      this.GetMunicipios(evt.id);
    }
    if (tipo == 'mun') {
      this.GetBairros(evt.id);
    }
    if (tipo == 'bairro') {
      this.GetBairros(evt.id);
    }
  }

}


