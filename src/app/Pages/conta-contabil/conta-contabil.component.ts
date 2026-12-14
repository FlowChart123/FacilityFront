import { Component, OnInit, ViewChild } from '@angular/core';
import { ContaContabilListComponent } from './conta-contabil-list/conta-contabil-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { ContaContabilFormComponent } from './conta-contabil-form/conta-contabil-form.component';
import { ContaContabilService } from 'src/app/Business/DataServices/ContaContabilService';

@Component({
  selector: 'app-conta-contabil',
  templateUrl: './conta-contabil.component.html',
  providers:[ContaContabilService]
  
})
export class ContaContabilComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ContaContabilFormComponent;
  @ViewChild('dataList') dataList: ContaContabilListComponent;

  constructor( private principalService: ContaContabilService,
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







