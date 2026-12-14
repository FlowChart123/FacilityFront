import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { UsuariosFormComponent } from './usuarios-form/usuarios-form.component';
import { UsuariosListComponent } from './usuarios-list/usuarios-list.component';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  providers:[CanalService]
  
})
export class UsuariosComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: UsuariosFormComponent;
  @ViewChild('dataList') dataList: UsuariosListComponent;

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
