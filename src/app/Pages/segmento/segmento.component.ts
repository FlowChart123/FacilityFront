import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { SegmentoFormComponent } from './segmento-form/segmento-form.component';
import { SegmentoListComponent } from './segmento-list/segmento-list.component';



@Component({
  selector: 'app-segmento',
  templateUrl: './segmento.component.html',
  styleUrls: ['./segmento.component.sass'],
  providers:[FilialService]
  
})
export class SegmentoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: SegmentoFormComponent;
  @ViewChild('dataList') dataList: SegmentoListComponent;

  constructor( private principalService: FilialService,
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
