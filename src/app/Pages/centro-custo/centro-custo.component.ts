import { Component, OnInit, ViewChild } from '@angular/core';
import { CentroCustoListComponent } from './centro-custo-list/centro-custo-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CentroCustoFormComponent } from './centro-custo-form/centro-custo-form.component';
import { CentroCustoService } from 'src/app/Business/DataServices/CentroCustoService';

@Component({
  selector: 'app-centro-custo',
  templateUrl: './centro-custo.component.html',
  providers:[CentroCustoService]
  
})
export class CentroCustoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: CentroCustoFormComponent;
  @ViewChild('dataList') dataList: CentroCustoListComponent;

  constructor( private principalService: CentroCustoService,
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







