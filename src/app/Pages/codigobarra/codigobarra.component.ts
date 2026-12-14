import { Component, OnInit, ViewChild } from '@angular/core';
import { CodigoBarraListComponent } from './codigobarra-list/codigobarra-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CodigoBarraFormComponent } from './codigobarra-form/codigobarra-form.component';
import { CodigoBarraService } from 'src/app/Business/DataServices/CodigoBarraService';



@Component({
  selector: 'app-codigobarra',
  templateUrl: './codigobarra.component.html',  
  providers:[CodigoBarraService]
  
})
export class CodigoBarraComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: CodigoBarraFormComponent;
  @ViewChild('dataList') dataList: CodigoBarraListComponent;

  constructor( private principalService: CodigoBarraService,
    private notifier: NotificationService ) {    
      super();
  }

  ngOnInit(): void {
      
  }

  editMode=false;
  model=null;
  Adding()
  {        
    this.editMode = true;     
    this.model=null;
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
    this.editMode=false;
  }
}
