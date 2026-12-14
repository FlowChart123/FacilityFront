import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { ClaimsFormComponent } from './claims-form/claims-form.component';
import { ClaimsListComponent } from './claims-list/claims-list.component';

@Component({
  selector: 'app-claims',
  templateUrl: './claims.component.html',
  providers:[CanalService]
  
})
export class ClaimsComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ClaimsFormComponent;
  @ViewChild('dataList') dataList: ClaimsListComponent;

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
