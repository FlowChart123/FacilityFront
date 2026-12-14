import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { FilialLastmileGrupoItemService } from 'src/app/Business/DataServices/FilialLastmileGrupoItemService';
import { FilialLastmileSearchModalComponent } from 'src/app/Pages/filial-lastmile/components/filial-lastmile-search-modal/filial-lastmile-search-modal.component';


const now = new Date();

@Component({
  selector: 'app-filial-lastmile-grupo-item-form',
  templateUrl: './filial-lastmile-grupo-item-form.component.html',
  providers: [FilialLastmileGrupoItemService, GenericListService, TenantService,],
})
export class FilialLastmileGrupoItemFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('lastmileSearch') lastmileSearch: FilialLastmileSearchModalComponent
  _lastmileNome='';
  @Input() ParentId;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  loading = false;

  constructor(
    private principalsService: FilialLastmileGrupoItemService,
    private genericService: GenericListService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private notifier: NotificationService,
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {
    
  }

  Initialize(obj) {
    this.model=obj;
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'FILIAL LASTMILE GRUPO ITEM';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'FILIAL LASTMILE GRPO ITEM';
      this.editMode = false;
      this._get_newModel();
    }

  }

  createForm() {    


    //console.log(this.model);
    if (this.model.filialLastMile)
    {
      this._lastmileNome=this.model.filialLastMile.transferencia;
    }

    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          filialLastMileGrupoId: [this.ParentId],
          filialLastMileId: [this.model.filialLastMileId, [Validators.required]],         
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
      filialLastMileGrupoId: '',
      filialLastMileId: '',      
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
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      // if (!this.model.id) {
      //   this.Back();
      // }
    });
  }


  GetProperty(d)
  {
  
    return this._lastmileNome;
  }

  OpenSearchLastMile()
  {
    this.lastmileSearch.open();
  }

  LoadSelects() {


  }


  SelectLastmile(e)
  {
      this._lastmileNome=e.transferencia;
      this.form.controls['filialLastMileId'].setValue(e.id);
  }

  ChangeDropdown(tipo, evt) {    
    
  }

}


