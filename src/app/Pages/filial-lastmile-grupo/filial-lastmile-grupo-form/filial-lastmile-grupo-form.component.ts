import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { FilialLastmileGrupoService } from 'src/app/Business/DataServices/FilialLastmileGrupoService';


const now = new Date();

@Component({
  selector: 'app-filial-lastmile-grupo-form',
  templateUrl: './filial-lastmile-grupo-form.component.html',
  providers: [FilialLastmileGrupoService, GenericListService, TenantService,],

})
export class FilialLastmileGrupoFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  loading = false;

  constructor(
    private principalsService: FilialLastmileGrupoService,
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
      this.title = 'FILIAL LASTMILE GRUPO';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'FILIAL LASTMILE GRPO';
      this.editMode = false;
      this._get_newModel();
    }

  }

  createForm() {
    let fi = localStorage.getItem('tenant-selecionada');
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          nome: [this.model.nome, [Validators.required]],
          codigo: [this.model.codigo, [Validators.required]],
          ordem: [this.model.ordem],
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
      nome: '',
      codigo: '',
      ordem: '',
    };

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

  SaveEnd() {
    this.submitted = true;    
    if (this.form.invalid) return;

    var vr = this.form.value;    
    // vr.tenantId=this.dropdownTenants.GetValue().id;
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (!this.model.id) {
        this.Back();
      }
    });
  }



  LoadSelects() {


  }


  ChangeDropdown(tipo, evt) {    
    
  }

}


