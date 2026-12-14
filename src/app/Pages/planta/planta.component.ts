import { Component, OnInit, ViewChild } from '@angular/core';
import { PlantaListComponent } from './planta-list/planta-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { PlantaFormComponent } from './planta-form/planta-form.component';
import { PlantaService } from 'src/app/Business/DataServices/PlantaService';


@Component({
  selector: 'app-planta',
  templateUrl: './planta.component.html',  
  providers:[PlantaService]
  
})
export class PlantaComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: PlantaFormComponent;
  @ViewChild('dataList') dataList: PlantaListComponent;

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
