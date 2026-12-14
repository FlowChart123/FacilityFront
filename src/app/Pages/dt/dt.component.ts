import { Component, OnInit, ViewChild } from '@angular/core';
import { DtListComponent } from './dt-list/dt-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { DtFormComponent } from './dt-form/dt-form.component';
import { DtService } from 'src/app/Business/DataServices/DtService';


@Component({
  selector: 'app-dt',
  templateUrl: './dt.component.html',  
  providers:[DtService]
  
})
export class DtComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: DtFormComponent;
  @ViewChild('dataList') dataList: DtListComponent;

  constructor( private principalService: DtService,
    private notifier: NotificationService ) {    
      super();
  }

  ngOnInit(): void {
      
  }

  editMode=false;

  Adding()
  {        
    this.editMode = true;
    this.dataForm.submitted=false;    
    this.dataForm.Initialize();
  }

  Edit(p)
  {
    this.editMode = true;   
    this.dataForm.model=p;
    this.dataForm.Initialize();   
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