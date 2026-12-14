import { Component, HostListener, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { UsuarioService } from 'src/app/Business/DataServices/UsuarioService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { AuthService } from 'src/app/Business/Services/AuthService';

@Component({
  selector: 'app-mega-menu-dynamic-favorites',
  templateUrl: './mega-menu-dynamic-favorites.component.html',
  styleUrls: ['./mega-menu-dynamic-favorites.component.css']
})
export class MegaMenuDynamicFavoritesComponent implements OnInit {

  constructor(private userService: UsuarioService,
    private authService: AuthService
  ) {

    EventEmitterService.get('megamenu').subscribe(px=>{
        this.loadmenu();
    })
   }


  GettipoLogin(){
    return this.authService.getSistema().toString();
  }
  
  menuItems = [

  ];



  ngOnInit(): void {
   this.loadmenu();
  }

  loadmenu(){
     let userid = localStorage.getItem('user_id');
    this.userService.GetMegaMenu(userid).subscribe(px => {
      this.menuItems = [];
      let cont = 1;
      px.map(p => {
        this.menuItems.push({
          id: p.id, menuId:p.menuId, name: p.rota, icon: p.css, rota: './pages/' + p.rota
        })
      })
    });
  }

  drop(event: CdkDragDrop<any[]>) {
    // moveItemInArray é uma função utilitária do CDK Drag and Drop
    // que lida com a reordenação de itens em um array.
    moveItemInArray(this.menuItems, event.previousIndex, event.currentIndex);

    //console.log('Ordem atualizada dos itens:', this.menuItems.map(item => item.name));

    let tmp = [];
    this.menuItems.map(px => {
      tmp.push(px.id);
    })

    this.userService.OrderMenu(tmp).subscribe(px => {

    });

  }




  //AREA DO CONTEXTMENU
  isMenuVisible: boolean = false;
  menuX: number = 0;
  menuY: number = 0;

  menuToAction = null;
  showContextMenu(event: MouseEvent, menu): void {
    this.menuToAction = menu;
    event.preventDefault(); // IMPORTANTE: Impede o menu nativo do navegador
    this.isMenuVisible = true;
    this.menuX = event.clientX;
    this.menuY = event.clientY;
  }


  menuAction(action: string): void {
    if (action == 'remove') {
      this.userService.RemovetMegaMenu(this.menuToAction.menuId).subscribe(px => {
          setTimeout(() => {
            this.loadmenu();
          }, 1000);
      })
    }
    this.isMenuVisible = false; // Fecha o menu após a ação  
  }

  @HostListener('document:scroll', ['$event'])
  @HostListener('document:keydown.escape', ['$event'])
  onAction(event: Event) {
    if (this.isMenuVisible) {
      this.isMenuVisible = false;
    }
  }


}
