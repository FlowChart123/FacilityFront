import { Component, OnInit, ViewChild } from '@angular/core';
import { ContasAPagarListComponent } from './contas-a-pagar-list/contas-a-pagar-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { ContasAPagarFormComponent } from './contas-a-pagar-form/contas-a-pagar-form.component';
import { TituloTntService } from 'src/app/Business/DataServices/TituloTntService';

@Component({
  selector: 'app-contas-a-pagar',
  templateUrl: './contas-a-pagar.component.html',
  providers:[TituloTntService]
  
})
export class ContasAPagarComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ContasAPagarFormComponent;
  @ViewChild('dataList') dataList: ContasAPagarListComponent;

  constructor( private principalService: TituloTntService,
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

