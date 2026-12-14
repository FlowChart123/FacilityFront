import { AfterViewInit, Component, ElementRef, HostListener, Input, OnInit, ViewChild } from '@angular/core';

import { MenuItemService } from 'src/app/Business/DataServices/MenuItemService';
import { MenuitemPlusModalComponent } from './menuitem-plus-modal/menuitem-plus-modal.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { MenuitemOptionsModalComponent } from '../menuitem-options-modal/menuitem-options-modal.component';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
declare var $: any;
declare var crypto: any;
declare var ShowOverlay: any;
declare var HideOverlay: any;

@Component({
  selector: 'app-menuitem-plus',
  templateUrl: './menuitem-plus.component.html',
  styleUrls: ['./menuitem-plus.component.scss'],
  providers: [MenuItemService]
})
export class MenuitemPlusComponent implements OnInit, AfterViewInit {

  @ViewChild("modal") modal: MenuitemPlusModalComponent;
  @ViewChild("options") options: MenuitemOptionsModalComponent;
  Movimentos = false;
  Lixeiras=false;

  constructor(private menuItemService: MenuItemService,
    private notifier: NotificationService,
  ) { }

  data = null;
  loading = false;
  @Input() sistema;

  ngAfterViewInit(): void {
  }

  ngOnInit(): void {
    this.LoadData();

  }


  LoadData() {
    this.disableControls = true;
    let id = this.sistema;  
    this.loading = true;

    this.menuItemService.LeftMenu(id, 1).subscribe(p => {
      this.loading = false;
      this.ExpandAll(p, false);
      this.data = p;
      this.disableControls = false;
      HideOverlay();
    });
  }


  
  Expand(obj) {
    obj.active = !obj.active;
  }

  ExpandAll(lista, mode) {
    lista.map(px => {
      px.active = mode;
      if (px.childs) {
        this.ExpandAll(px.childs, mode);
      }
    });
  }


  OnUpdate(vr) {
    this.LoadData();
  }



  Delete(item) {
    
    this.menuItemService.Delete(item.id).subscribe(px => {
      this.LoadData();
    })
  }

  AddGrupo(){
    let o = this.data.length;
    let m = this.GetNewModel(null,o);
    this.AbrirOpcoes(m,null,1);
  }
  AddChild(parent){
    let o = parent.childs.length;
    let m = this.GetNewModel(parent.id,o);
    this.AbrirOpcoes(m,parent,2);
  }

  AddLink(parent){
    let o = parent.childs.length;
    let m = this.GetNewModel(parent.id,o);
    this.AbrirOpcoes(m,parent,3);
  }

  lastModel = null;
  lastParent = null;
  AbrirOpcoes(menu, parent, level) {
    menu.menuItemParentId = parent ? parent.id : null;
    this.lastModel = menu;
    this.lastParent=parent;
    this.modal.open(menu, level, this.sistema);
  }

  GetNewModel(_parentId, newOrder) {
    return {
      childs: [],
      css: '',
      expand: true,
      //id: crypto.randomUUID(),
      menuItemParentId: _parentId,
      menuOrder: newOrder,
      title: null,
      url: '',
      enabled: true,      
    }
  }


  FindAndReplace(ini, obj) {
    ini.map(a => {
      if (a.id == obj.id) {
        a.title = obj.menuText;
        a.url = obj.url;
        a.css = obj.cssClass;
        a.id = obj.id;
      }
      if (a.childs)
        this.FindAndReplace(a.childs, obj);
    })
  }

  UnUpdate(obj) {
    let edit = obj.id ? true : false;

    this.menuItemService.InsertOrUpdate(obj).subscribe(p => {
      if (edit == true)
        this.FindAndReplace(this.data, p);
      else {
        //tualizar a tree com o novo item
        ShowOverlay();
        if (obj.menuItemParentId) {
          this.disableControls = true;
          this.menuItemService.PartialMenu(this.sistema, 1, obj.menuItemParentId).subscribe(p => {
            p.map(px => {
              px.active = false;
            });
            this.lastParent.childs = p;
            this.disableControls = false;
          });
          HideOverlay();
        }
        else {
          this.LoadData();
        }        
      }
      EventEmitterService.get('update-left-menu').emit(null);
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      this.modal.close();

      //reordenar
      // this.menuItemService.SaveBatch(this.data).subscribe(p => {
      //   alert('ok');
      //   this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      //   this.LoadData();
      // });

    });
  }

  disableControls = false;
  DoAction(evento, obj, pai) {
    //validar a movimentação

    if (evento == 'up') {
      if (obj.menuOrder <= 0) return;
    }
    if (evento == 'down') {
      if (pai != null)
        if (obj.menuOrder >= (pai.childs.length - 1)) return;

      if (pai == null)
        if (obj.menuOrder >= (this.data.length - 1)) return;
    }


    if (this.disableControls == true) return;

    //continuar
    let newPos = 0;

    if (evento == 'up') {
      newPos = obj.menuOrder - 1;
    }
    if (evento == 'down') {
      newPos = obj.menuOrder + 1;
    }


    let pos = {
      newPosition: newPos,
      oldPosition: obj.menuOrder,
      menuId: obj.id,
      parentId: pai ? pai.id : null
    };

    this.disableControls = true;
    ShowOverlay();
    this.menuItemService.ChangePosition(pos).subscribe(k => {
      if (pai) {
        this.menuItemService.PartialMenu(this.sistema, 1, pai.id).subscribe(p => {
          p.map(px => {
            px.active = false;
          });
          pai.childs = p;
          this.disableControls = false;
        });
        HideOverlay();
      }
      else {
        this.LoadData();
      }
    });


  }


}

