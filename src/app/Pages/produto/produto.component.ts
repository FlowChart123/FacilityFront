import { Component, OnInit, ViewChild } from '@angular/core';
import { ProdutoListComponent } from './produto-list/produto-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { ProdutoFormComponent } from './produto-form/produto-form.component';
import { ProdutoService } from 'src/app/Business/DataServices/ProdutoService';
@Component({
  selector: 'app-produto',
  templateUrl: './produto.component.html',  
  providers:[ProdutoService]  
})
export class ProdutoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ProdutoFormComponent;
  @ViewChild('dataList') dataList: ProdutoListComponent;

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
