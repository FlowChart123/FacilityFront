import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { TenantClienteFormComponent } from './tenant-cliente-form/tenant-cliente-form.component';
import { TenantClienteListComponent } from './tenant-cliente-list/tenant-cliente-list.component';

@Component({
  selector: 'app-tenant-cliente',
  templateUrl: './tenant-cliente.component.html',
  providers: [CanalService]

})
export class TenantClienteComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: TenantClienteFormComponent;
  @ViewChild('dataList') dataList: TenantClienteListComponent;

  constructor(private principalService: CanalService,
    private notifier: NotificationService) {
    super();
  }

  ngOnInit(): void {

  }

  editMode = false;
  model = null;

  Adding() {
    this.editMode = true;
    this.model = null;
    setTimeout(() => {
      this.dataForm.Initialize();
    }, 500);
  }

  Edit(p) {    
    
    this.editMode = true;
    setTimeout(() => {      
      this.dataForm.Edit(p);
    }, 500);
    
  }


  PrintContent() {
    super.onPrintByClass('printer');
  }

  FormCallBack(obj) {
    //this.dataList._RefreshData();
    this.editMode = false;
  }
}
