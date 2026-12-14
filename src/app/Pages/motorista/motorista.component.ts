import { Component, OnInit, ViewChild } from '@angular/core';
import { MotoristaListComponent } from './motorista-list/motorista-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { MotoristaFormComponent } from './motorista-form/motorista-form.component';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';



@Component({
  selector: 'app-motorista',
  templateUrl: './motorista.component.html',
  styleUrls: ['./motorista.component.sass'],
  providers:[MotoristaService]
  
})
export class MotoristaComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: MotoristaFormComponent;
  @ViewChild('dataList') dataList: MotoristaListComponent;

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
