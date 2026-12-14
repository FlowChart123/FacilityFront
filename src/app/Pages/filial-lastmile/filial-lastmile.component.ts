import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { FilialLastmileFormComponent } from './filial-lastmile-form/filial-lastmile-form.component';
import { FilialLastmileListComponent } from './filial-lastmile-list/filial-lastmile-list.component';

@Component({
  selector: 'app-filial-lastmile',
  templateUrl: './filial-lastmile.component.html',
  providers:[CanalService]
  
})
export class FilialLastmileComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: FilialLastmileFormComponent;
  @ViewChild('dataList') dataList: FilialLastmileListComponent;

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
