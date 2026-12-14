import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { ProdutoGrupoFormComponent } from './produto-grupo-form/produto-grupo-form.component';
import { ProdutoGrupoListComponent } from './produto-grupo-list/produto-grupo-list.component';

@Component({
  selector: 'app-produto-grupo',
  templateUrl: './produto-grupo.component.html',
  providers:[CanalService]
  
})
export class ProdutoGrupoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ProdutoGrupoFormComponent;
  @ViewChild('dataList') dataList: ProdutoGrupoListComponent;

  constructor( private principalService: CanalService,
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
