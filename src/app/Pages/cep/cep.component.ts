import { Component, OnInit, ViewChild } from '@angular/core';
import { CepListComponent } from './cep-list/cep-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CepFormComponent } from './cep-form/cep-form.component';
import { CepService } from 'src/app/Business/DataServices/CepService';

@Component({
  selector: 'app-cep',
  templateUrl: './cep.component.html',
  providers:[CepService]
  
})
export class CepComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: CepFormComponent;
  @ViewChild('dataList') dataList: CepListComponent;

  constructor( private principalService: CepService,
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
    this.model = p;
    this.editMode = true; 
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
