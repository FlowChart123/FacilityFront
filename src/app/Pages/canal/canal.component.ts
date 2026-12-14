import { Component, OnInit, ViewChild } from '@angular/core';
import { CanalListComponent } from './canal-list/canal-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalFormComponent } from './canal-form/canal-form.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';

@Component({
  selector: 'app-canal',
  templateUrl: './canal.component.html',
  providers:[CanalService]
  
})
export class CanalComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: CanalFormComponent;
  @ViewChild('dataList') dataList: CanalListComponent;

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
