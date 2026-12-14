import { Component, OnInit, ViewChild } from '@angular/core';
import { EmpresaListComponent } from './empresa-list/empresa-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { EmpresaFormComponent } from './empresa-form/empresa-form.component';
import { EmpresaService } from 'src/app/Business/DataServices/EmpresaService';



@Component({
  selector: 'app-empresa',
  templateUrl: './empresa.component.html',  
  providers:[EmpresaService]
  
})
export class EmpresaComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: EmpresaFormComponent;
  @ViewChild('dataList') dataList: EmpresaListComponent;

  constructor( private principalService: EmpresaService,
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
