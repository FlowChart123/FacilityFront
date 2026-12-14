import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { VeiculoService } from 'src/app/Business/DataServices/VeiculoService';
import { VeiculoTntFormComponent } from './veiculo-tnt-form/veiculo-tnt-form.component';
import { VeiculoTntListComponent } from './veiculo-tnt-list/veiculo-tnt-list.component';



@Component({
  selector: 'app-veiculo',
  templateUrl: './veiculo-tnt.component.html',
  styleUrls: ['./veiculo-tnt.component.sass'],
  providers:[VeiculoService]
  
})
export class VeiculoTntComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: VeiculoTntFormComponent;
  @ViewChild('dataList') dataList: VeiculoTntListComponent;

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
