import { Component, HostListener, OnInit } from '@angular/core';
import { ThemeOptions } from '../../../theme-options';
import { select } from '@angular-redux/store';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import {
  PerfectScrollbarConfigInterface,
  PerfectScrollbarComponent, PerfectScrollbarDirective
} from 'ngx-perfect-scrollbar';
import { SupplementService } from 'src/app/Business/DataServices/SupplementService';
import { LeftMenuModel } from 'src/app/Business/UIModels/LeftMenu';
import { MenuItemService } from 'src/app/Business/DataServices/MenuItemService';
import { UsuarioService } from 'src/app/Business/DataServices/UsuarioService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { AuthService } from 'src/app/Business/Services/AuthService';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent implements OnInit {
  public extraParameter: any;
  dynamicMenus = [];

  constructor(
    public globals: ThemeOptions,
    private activatedRoute: ActivatedRoute,
    private supplements: SupplementService,
    private menuItemService: MenuItemService,
    private userService: UsuarioService,
    private router: Router,
    private authService: AuthService
  ) {
      EventEmitterService.get('update-left-menu').subscribe(px=>{
        this.GetLeftMenu();
      });
  }

  @select('config') public config$: Observable<any>;

  public config: PerfectScrollbarConfigInterface = {};
  private newInnerWidth: number;
  private innerWidth: number;
  activeId = 'dashboards';

  toggleSidebar() {
    this.globals.toggleSidebar = !this.globals.toggleSidebar;
    this.globals.sidebarHover = !this.globals.toggleSidebar;
  }

  sidebarHover() {
    this.globals.sidebarHover = !this.globals.sidebarHover;
  }

  sidebarHoverMouseOut() {
    this.globals.sidebarHover = false;
  }

  sidebarHoverMouseIn() {
    this.globals.sidebarHover = true;
  }


  GetUrl(m: LeftMenuModel) {
    return "/pages/" + m.url.toString().toLowerCase();
  }

  GetIcon(obj) {
    let css = 'vsm-icon ' + obj.css;
    return css;
  }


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
    let tmp = {
      action: action,
      menuId: this.menuToAction.id,
      userId: localStorage.getItem('user_id')
    }

    this.userService.SetMegaMenu(tmp).subscribe(px => {
      setTimeout(() => {
        EventEmitterService.get('megamenu').emit(null);
      }, 1000);
    })
    this.isMenuVisible = false; // Fecha o menu após a ação  

  }

  @HostListener('document:scroll', ['$event'])
  @HostListener('document:keydown.escape', ['$event'])
  onAction(event: Event) {
    if (this.isMenuVisible) {
      this.isMenuVisible = false;
    }
  }



  GetLeftMenu() {
    let id = this.authService.getSistema();
    this.menuItemService.LeftMenu(id, 0).subscribe(p => {
      this.dynamicMenus = p;
    })
  }

  ngOnInit() {

    this.GetLeftMenu();
    setTimeout(() => {
      this.innerWidth = window.innerWidth;
      this.globals.toggleSidebar = true;
      if (this.innerWidth < 1200) {
        //this.globals.toggleSidebar = true;
      }
    });

    this.extraParameter = this.activatedRoute.snapshot.firstChild.routeConfig.path;

  }

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.newInnerWidth = event.target.innerWidth;

    if (this.newInnerWidth < 1200) {
      this.globals.toggleSidebar = true;
    } else {
      this.globals.toggleSidebar = false;
    }

  }

  GettipoLogin() {
    let u = this.authService.getSistema().toString();    
    //console.log(u);
    return u;
  }


  GoHome() {
    this.router.navigate(['/']);
  }
}
