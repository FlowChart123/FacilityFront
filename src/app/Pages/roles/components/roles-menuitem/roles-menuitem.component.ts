import { Component, Input, OnInit } from '@angular/core';
import { ThemeService } from 'ng2-charts';
import { MenuItemService } from 'src/app/Business/DataServices/MenuItemService';
import { RoleService } from 'src/app/Business/DataServices/RoleService';

@Component({
  selector: 'app-roles-menuitem',
  templateUrl: './roles-menuitem.component.html',
  styleUrls: ['./roles-menuitem.component.css']
})
export class RolesMenuitemComponent implements OnInit {

  constructor(private menuItemService: MenuItemService, private roleService: RoleService) { }

  ngOnInit(): void {

  }
  _roleid;
  @Input() set RoleId(vr) {
    this._roleid = vr
    this.LoadSelects();
  };
  get RoleId() {
    return this._roleid;
  }

  menuItems = [];

  LoadSelects() {

    this.roleService.MenusForRole(this.RoleId).subscribe(roles => {

      let isInList = function (id) {
        let res = roles.filter(p => {
          return p.menuItemId == id;
        });
        if (res && res.length > 0) return true;
        return false;
      };

      this.menuItemService.LeftMenu(1, 0).subscribe(px => {
        px.map(a => {
          a['selected'] = isInList(a['id']);
          a.childs.map(b => {
            b['selected'] = isInList(b['id']);;
            b.childs.map(c => {
              c['selected'] = isInList(c['id']);;
            });
          });
        });
        this.menuItems = px;
      })


    })



  }

  setSelected(item, level, l1, l0) {

    if (level == 2 && (l1.selected == true && l0.selected == true))
      item.selected = !item.selected;

    if (level == 1 && (l0.selected == true))
      item.selected = !item.selected;

    if (level == 0) {
      item.selected = !item.selected;
    }

    var idsToAddTogheter = [];

    var refilled = function (item) {
      if (item.childs) {
        let can = true;
        item.childs.map(px => {
          if (px.selected == true) can = false;
        });

        if (can == true) {
          item.childs.map(px => {
            px.selected = true;
            idsToAddTogheter.push(px.id);
            refilled(px);
          });
        }
      }
    }
    if (item.selected == true) {
      refilled(item);
    }


    let send = {
      menuId: item.id,
      roleId: this.RoleId,
      checked: item.selected
    };

    this.roleService.SetMenuForRole(send).subscribe(p => {

    });
    if (idsToAddTogheter.length > 0) {

      let send2 = {
        ids: idsToAddTogheter,
        roleId: this.RoleId,
        checked: item.selected
      }

      this.roleService.SetStatusBucket(send2).subscribe(p => {

      });
    }
  }

  SetAll() {
    let ids = [];
    this.menuItems.map(a => {
      a['selected'] = true;
      ids.push(a['id']);
      a.childs.map(b => {
        b['selected'] = true;
        ids.push(b['id']);
        b.childs.map(c => {
          c['selected'] = true;
          ids.push(c['id']);
        });
      });
    });

    let send2 = {
      ids: ids,
      roleId: this.RoleId,
      checked: true
    }
    this.roleService.SetStatusBucket(send2).subscribe(p => {

    });

  }
  UnsetAll() {
    let ids = [];
    this.menuItems.map(a => {
      a['selected'] = false;
      ids.push(a['id']);
      a.childs.map(b => {
        b['selected'] = false;
        ids.push(b['id']);
        b.childs.map(c => {
          c['selected'] = false;
          ids.push(c['id']);
        });
      });
    });

    let send2 = {
      ids: ids,
      roleId: this.RoleId,
      checked: false
    }
    this.roleService.SetStatusBucket(send2).subscribe(p => {

    });
  }
}
