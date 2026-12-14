import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CepService } from 'src/app/Business/DataServices/CepService';
import { MatrixNotaFiscalModalComponent } from '../matrix-pendencia-page/components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';

@Component({
  selector: 'app-rotas',
  templateUrl: './rotas.component.html',
  providers:[CepService]
  
})
export class Rotasomponent extends BasePageComponent implements OnInit {
  // @ViewChild('dataForm') dataForm: CepFormComponent;
  // @ViewChild('dataList') dataList: CepListComponent;
  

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
    // this.dataList._RefreshData();
    this.editMode = false;
  }


  
}
