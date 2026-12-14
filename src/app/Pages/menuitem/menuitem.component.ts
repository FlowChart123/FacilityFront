
import { ChangeDetectorRef, Component, Input, OnInit, ViewChild } from '@angular/core';
import { PrimeNGConfig, TreeDragDropService, TreeNode } from 'primeng/api';
import { NodeService, nodeData } from './components/nodeservice';
import { MenuItemService } from 'src/app/Business/DataServices/MenuItemService';




@Component({
  selector: 'app-menuitem2',
  templateUrl: './menuitem.component.html',
  styleUrls: ['./menuitem.component.css'],
  providers: [NodeService, TreeDragDropService, MenuItemService]
})
export class Menuitem2Component implements OnInit {


  constructor(
  ) { }

  ngOnInit() {

    
  }



}

