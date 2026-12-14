import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { VeiculoFormComponent } from './veiculo-form/veiculo-form.component';
import { VeiculoListComponent } from './veiculo-list/veiculo-list.component';
import { VeiculoService } from 'src/app/Business/DataServices/VeiculoService';



@Component({
  selector: 'app-veiculo',
  templateUrl: './veiculo.component.html',
  styleUrls: ['./veiculo.component.sass'],
  providers:[VeiculoService]
  
})
export class VeiculoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: VeiculoFormComponent;
  @ViewChild('dataList') dataList: VeiculoListComponent;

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
    this.dataForm.Initialize(null);
  }

  Edit(p)
  {    
    this.editMode = true;   
    this.model=p;  
    this.dataForm.Initialize(p.id);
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
