import { Component, OnInit, ViewChild } from '@angular/core';
import { FilialListComponent } from './filial-list/filial-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { FilialFormComponent } from './filial-form/filial-form.component';
import { FilialService } from 'src/app/Business/DataServices/FilialService';



@Component({
  selector: 'app-filial',
  templateUrl: './filial.component.html',
  styleUrls: ['./filial.component.sass'],
  providers:[FilialService]
  
})
export class FilialComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: FilialFormComponent;
  @ViewChild('dataList') dataList: FilialListComponent;

  constructor( private principalService: FilialService,
    private notifier: NotificationService ) {    
      super();
  }

  ngOnInit(): void {
      
  }

  editMode=false;
  model=null;

  Adding()
  {        
    this.model=null;
    this.editMode = true;    
  }

  Edit(p)
  {
    this.editMode = true;   
    this.model=p;  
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
