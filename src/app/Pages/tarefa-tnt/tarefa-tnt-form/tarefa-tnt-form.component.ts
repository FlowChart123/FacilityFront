import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TarefaTntService } from 'src/app/Business/DataServices/TarefaTntService';
import { TarefaHistoricoListComponent } from '../../tarefa-historico/tarefa-historico-list/tarefa-historico-list.component';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { TarefaService } from 'src/app/Business/DataServices/TarefaService';

const now = new Date();

@Component({
  selector: 'app-tarefa-tnt-form',
  templateUrl: './tarefa-tnt-form.component.html',  
  providers: [GenericListService, TarefaTntService, FilialService, TarefaService],

})
export class TarefaTntFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  
  @ViewChild('historico') historico: TarefaHistoricoListComponent;
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('dropdownFiliais') dropdownFiliais: SeletorDropdownComponent;
  @ViewChild('dropdownTarefas') dropdownTarefas: SeletorDropdownComponent;
  @ViewChild('dropdownStatus') dropdownStatus: SeletorDropdownComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  usuarios = [];

  constructor(
    private principalsService: TarefaTntService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private filialService: FilialService,
    private tarefaService: TarefaService,
    private genericList: GenericListService
  ) { }

  @Input() model;

  ngOnInit(): void {       
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';

    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'TAREFA - TNT';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'TAREFA - TNT';
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          descricao: [this.model.descricao,[Validators.required]],
          chave: [this.model.chave,[Validators.required]],
          filialId:[this.model.filialId,[Validators.required]],
          tarefaId:[this.model.tarefaId,[Validators.required]],
          tarefaStatusId:[this.model.tarefaStatusId,[Validators.required]],
          prioridade:[this.model.prioridade,[]],
          inicio:[this.model.inicio,[]],
          final:[this.model.final,[]],
          ativo: [this.model.ativo],
        }
      )
      if (this.model.id && this.model.id>0)
        this.LoadUsuarios();

      this.LoadSelects(); 
  }

  

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    let dt = new Date();
    var ln = {
      id: null,
      descricao: '',
      chave: '',
      filialId:null,
      tarefaId:null,
      tarefaStatusId:null,
      prioridade:null,
      inicio:null,
      final:null,
      ativo:true
    };
    this.model = ln;
    this.createForm();    
  }

  _get_record(id) {    
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {      
      this.model = p;
      this.createForm();    

      setTimeout(() => {        
        this.historico.ParentId=this.model.id;
        this.historico.Initialize();          
      }, 1000);
      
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
    vr.tenantId = this.model.tenantId;   
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (!this.model.id) {
        this.Back();
      }
    });
  }
 

  LoadUsuarios() {    
    let tenantid=localStorage.getItem('tenant-selecionada');    
    this.principalsService.ListUsersAttached(tenantid, this.model.id).subscribe(px => {      
      px.map(p => {
        this.usuarios.push({ id: p.userId, name: p.nome, ativo: p.status });
      });
    })
  }
 
  Check(d) {    
    let tenantid=localStorage.getItem('tenant-selecionada');    
    this.principalsService.SetUserAttached(tenantid,this.model.id,d.id,d.ativo).subscribe(px=>{

    });
  }

  ChangeDropdown(tipo, evt) {
    if (tipo=='filial'){
      this.form.controls["filialId"].setValue(evt.id);
    }
    if (tipo=='tarefa'){
      this.form.controls["tarefaId"].setValue(evt.id);
    }
    if (tipo=='status'){
      this.form.controls["tarefaStatusId"].setValue(evt.id);
    }
  }

  LoadSelects() {      
    this.filialService.CurrentTenantId().subscribe(px=>{
      var tmp=[];      
      px.map(a=>{
        tmp.push({id:a.id, caption:a.nomeFilial});
      })
      this.dropdownFiliais.SetItems(tmp);
      if (this.model.filialId){
        this.dropdownFiliais.SetValue(this.model.filialId);
      }
    })

    this.tarefaService.List().subscribe(px=>{
      var tmp=[];      
      px.map(a=>{
        tmp.push({id:a.id, caption:a.descricao});
      })
      this.dropdownTarefas.SetItems(tmp);
      if (this.model.tarefaId){
        this.dropdownTarefas.SetValue(this.model.tarefaId);
      }
    })

    this.genericList.ListTarefaStatus().subscribe(px=>{
      var tmp=[];      
      px.map(a=>{
        tmp.push({id:a.id, caption:a.descricao});
      })
      this.dropdownStatus.SetItems(tmp);
      if (this.model.tarefaStatusId){
        this.dropdownStatus.SetValue(this.model.tarefaStatusId);
      }
    })


  }


  
}


