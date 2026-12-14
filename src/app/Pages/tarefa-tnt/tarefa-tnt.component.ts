import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';

import { PlantaService } from 'src/app/Business/DataServices/PlantaService';
import { TarefaTntFormComponent } from './tarefa-tnt-form/tarefa-tnt-form.component';
import { TarefaTntListComponent } from './tarefa-tnt-list/tarefa-tnt-list.component';


@Component({
  selector: 'app-tarefa-tnt',
  templateUrl: './tarefa-tnt.component.html',  
  providers:[PlantaService]
  
})
export class TarefaTntComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: TarefaTntFormComponent;
  @ViewChild('dataList') dataList: TarefaTntListComponent;

  constructor( private principalService: PlantaService,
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
