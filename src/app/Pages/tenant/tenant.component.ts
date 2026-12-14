import { Component, OnInit, ViewChild } from '@angular/core';
import { TenantListComponent } from './tenant-list/tenant-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { TenantFormComponent } from './tenant-form/tenant-form.component';
import { TenantService } from 'src/app/Business/DataServices/TenantService';

@Component({
  selector: 'app-tenant',
  templateUrl: './tenant.component.html',  
  providers:[TenantService]
  
})
export class TenantComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: TenantFormComponent;
  @ViewChild('dataList') dataList: TenantListComponent;

  constructor( private principalService: TenantService,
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
    this.model=null;     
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
