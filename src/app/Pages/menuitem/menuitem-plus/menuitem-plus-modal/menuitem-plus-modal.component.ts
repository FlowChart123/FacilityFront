import { P } from '@angular/cdk/keycodes';
import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { appRoutes } from 'src/app/app-routes';
import { MenuItemService } from 'src/app/Business/DataServices/MenuItemService';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-menuitem-plus-modal',
  templateUrl: './menuitem-plus-modal.component.html',
  styleUrls: ['./menuitem-plus-modal.css']
})
export class MenuitemPlusModalComponent implements OnInit {

  @Input() model;
  @Input() sistema;
  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @ViewChild('dropdownUrl') dropdownUrl: SeletorDropdownComponent;
  form: FormGroup;
  level = null;
  submitted = false;


  private modal: NgbModalRef;
  @Output() OnUpdate = new EventEmitter<any>();

  constructor(private modalService: NgbModal,
    private menuItemService: MenuItemService,
    private detector: ChangeDetectorRef, private _supService: PessoaService,
    private trasTnt: TransportadorTntService,
    private fb: FormBuilder,
    private notifier: NotificationService
  ) {
  }

  ngOnInit(): void {

  }  
  open(obj, _level, sistemaid) {
    this.sistema = sistemaid;
    this.model = obj;
    this.level = _level;
    this.createForm();

    this.modal = this.modalService.open(this.content, {
      // size: 'sm',
      // windowClass: 'modal-primary modal-large'
    });


  }

  InitDropdown(evt) {    
    let t = evt as SeletorDropdownComponent;
    let tmp = [];
    let legs = [];
    appRoutes[0].children.map(px => {
      if (px.path.toLowerCase().indexOf('pages') > -1) {
        if (px.data.sistema) {
          px.data.sistema.map(pp => {
            
            if (pp == this.sistema) {
              legs.push(px.path);
            }
          });
        }
      }
    })
    legs.sort();
    legs.map(px => {

      tmp.push({ id: px, caption: px });
    })

    t.SetItems(tmp);
    if (this.model.url) {
      let y = this.model.url.toLowerCase();
      let o = tmp.find(p => {
        return p.id.toLowerCase().indexOf(y) > -1;
      })
      if (o) {
        t.SetValue(o.id);
      }
      else {
        this.form.controls['url'].setValue(null);
        this.model.url = null;
      }
    }
  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          title: [this.model.title, [Validators.required]],
          url: [this.model.url, [Validators.required]],
          css: [this.model.css],
          enabled: [this.model.enabled],
          menuOrder: [this.model.menuOrder],
          menuItemParentId: [this.model.menuItemParentId ? this.model.menuItemParentId : null],
        }
      )

    if (this.level != 3) {
      this.form.controls['url'].disable();
    }
  }

  ChangeDropdown(modo, obj) {
    let tx = obj.id.split('/');
    let realValue = '';
    if (tx.length > 1) {
      realValue = tx[1];
    } else realValue = obj.id;

    this.form.controls['url'].setValue(realValue);
    this.model.url = obj.id;
  }
  close() {
    this.modal.close();
  }


  SaveEnd() {

    this.submitted = true;
    if (!this.form.valid) return;
    let vr = this.form.value;
    if (this.level != 3) {
      vr.url = '';
    }
    vr.fullPath = '';
    vr.menuText = vr.title;
    vr.menuItemSistemaId = this.sistema;
    vr.cssClass = vr.css;

    if (vr.nodeCallAddId) {
      vr.menuItemParentId = vr.parentId
    }

    this.OnUpdate.emit(vr);

  }

  OnChangeIcon(evt) {
    this.form.controls['css'].setValue(evt);
    this.model.css = evt;
    //this.notifier.openToast('Não esqueça de salvar o menu para que as alterações tenham efeito!',"Confirmado!","success");
  }
}
