import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { TransportadorFormComponent } from './transportador-form/transportador-form.component';
import { TransportadorListComponent } from './transportador-list/transportador-list.component';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';



@Component({
  selector: 'app-transportador',
  templateUrl: './transportador.component.html',
  styleUrls: ['./transportador.component.sass'],
  providers:[TransportadorTntService]
  
})
export class TransportadorComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: TransportadorFormComponent;
  @ViewChild('dataList') dataList: TransportadorListComponent;

  constructor( private principalService: TransportadorTntService,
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
