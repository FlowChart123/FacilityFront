import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { VeiculoService } from 'src/app/Business/DataServices/VeiculoService';
import { TurnoTntFormComponent } from './turno-tnt-form/turno-tnt-form.component';
import { TurnoTntListComponent } from './turno-tnt-list/turno-tnt-list.component';



@Component({
  selector: 'app-turon',
  templateUrl: './turno-tnt.component.html',  
  providers:[VeiculoService]
  
})
export class TurnoTntComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: TurnoTntFormComponent;
  @ViewChild('dataList') dataList: TurnoTntListComponent;

  constructor( private veiculoService: VeiculoService,
    private notifier: NotificationService ) {    
      super();
  }

  ngOnInit(): void {
      
  }

  editMode=false;
  model=null;

  Adding()
  {        
    this.model=null;
    this.editMode = true;    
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
