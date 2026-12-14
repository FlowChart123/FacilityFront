import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { RolesFormComponent } from './roles-form/roles-form.component';
import { RolesListComponent } from './roles-list/roles-list.component';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  providers:[CanalService]
  
})
export class RolesComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: RolesFormComponent;
  @ViewChild('dataList') dataList: RolesListComponent;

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
