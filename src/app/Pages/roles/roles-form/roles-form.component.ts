import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClaimService } from 'src/app/Business/DataServices/ClaimsService';
import { RoleService } from 'src/app/Business/DataServices/RoleService';
import { Role } from 'src/app/Business/Models/role';

import { NotificationService } from 'src/app/Business/Services/NotificationService';



const now = new Date();

@Component({
  selector: 'app-roles-form',
  templateUrl: './roles-form.component.html',
  providers: [RoleService, ClaimService],

})
export class RolesFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  // @ViewChild("dropdownTenants") dropdownTenants: SeletorDropdownComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  allclaims = [];

  constructor(
    private principalsService: RoleService,
    private claimService: ClaimService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private notifier: NotificationService,
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {
    this.Initialize();

    if (this.model.id) {
      this.claimService.ListForRole(this.model.id).subscribe(pp => {        
        this.claimService.List().subscribe(p => {
          p.map(z=>{
            let have = pp.find(h=>h.value==z.claimValue);
            if (!have || have==undefined)
              z.select=false;
            else z.select=true;
          });
          this.allclaims = p;
        });

      })
    }
  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'ROLES/REGRAS';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'ROLES/REGRAS';
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          name: [this.model.name, [Validators.required]],
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      id: null,
      name: '',
      normalizedName: '',
      concurrencyStamp: 0
    } as Role;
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
    // this.dropdownTenants.AvoidValue(null,'Campo obrigatório');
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


  ChangeDropdown(tipo, evt) {

  }

  AddClaimToRole(l)
  {
    let idClaim=l.id;
    
    if (l.select==true)
    {
      this.principalsService.AddClaimToRole(this.model.id,idClaim).subscribe(p=>{

      });
    }        
    else
    {
      this.principalsService.RemoveClaimInRole(this.model.id,idClaim).subscribe(p=>{

      });
    }
  }


}


