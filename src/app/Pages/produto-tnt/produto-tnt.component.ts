import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { ProdutoService } from 'src/app/Business/DataServices/ProdutoService';
import { ProdutoTntFormComponent } from './produto-tnt-form/produto-tnt-form.component';
import { ProdutoTntListComponent } from './produto-tnt-list/produto-tnt-list.component';
@Component({
  selector: 'app-produto-tnt',
  templateUrl: './produto-tnt.component.html',  
  providers:[ProdutoService]  
})
export class ProdutoTntComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ProdutoTntFormComponent;
  @ViewChild('dataList') dataList: ProdutoTntListComponent;

  constructor( private principalService: ProdutoService,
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
    this.editMode=false;
  }
}
