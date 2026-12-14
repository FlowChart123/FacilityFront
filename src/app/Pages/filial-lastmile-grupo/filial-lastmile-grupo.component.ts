import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { FilialLastmileGrupoFormComponent } from './filial-lastmile-grupo-form/filial-lastmile-grupo-form.component';
import { FilialLastmileGrupoListComponent } from './filial-lastmile-grupo-list/filial-lastmile-grupo-list.component';

@Component({
  selector: 'app-filial-grupo-lastmile',
  templateUrl: './filial-lastmile-grupo.component.html',
  providers:[CanalService]
  
})
export class FilialLasmileGrupoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: FilialLastmileGrupoFormComponent;
  @ViewChild('dataList') dataList: FilialLastmileGrupoListComponent;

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
