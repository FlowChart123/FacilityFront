import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { ClienteFormComponent } from './cliente-form/cliente-form.component';
import { ClienteListComponent } from './cliente-list/cliente-list.component';



@Component({
  selector: 'app-cliente',
  templateUrl: './cliente.component.html',  
  providers:[MotoristaService]
  
})
export class ClienteComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ClienteFormComponent;
  @ViewChild('dataList') dataList: ClienteListComponent;

  constructor( private principalService: MotoristaService,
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
    this.dataForm.initializeForm(this.model);
  }

  Edit(p)
  {
    this.editMode = true;     
    this.model=p;
    this.dataForm.initializeForm(this.model);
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

  initForm(ev){
    
  }
}
