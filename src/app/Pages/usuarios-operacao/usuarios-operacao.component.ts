import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { UsuariosOperacaoListComponent } from './usuarios-operacao-list/usuarios-operacao-list.component';
import { UsuariosOperacaoFormComponent } from './usuarios-operacao-form/usuarios-operacao-form.component';

@Component({
  selector: 'app-usuarios-operacao',
  templateUrl: './usuarios-operacao.component.html',
  providers:[CanalService]
  
})
export class UsuariosOperacaoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: UsuariosOperacaoFormComponent;
  @ViewChild('dataList') dataList: UsuariosOperacaoListComponent;

  constructor( private principalService: CanalService,
    private notifier: NotificationService ) {    
      super();
  }

  ngOnInit(): void {
      
  }

  editMode=false;
  model = null;

  Adding()
  {        
    this.editMode = true;
    this.model = null;    
  }

  Edit(p)
  {
    this.editMode = true;   
    this.model = p;
  }

  
  PrintContent()
  {
    super.onPrintByClass('printer');
  }
  
  FormCallBack(obj)
  {    
    this.dataList._RefreshData();
    this.editMode = false;
  }
}
