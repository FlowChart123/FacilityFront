import { Component, Inject, OnInit, Renderer2, ViewChild } from '@angular/core';
import { PessoaListComponent } from './pessoa-list/pessoa-list.component';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { PessoaFormComponent } from './pessoa-form/pessoa-form.component';
import { environment } from 'src/environments/environment';
import { DOCUMENT } from '@angular/common';

declare var initMap: any;
declare var _api_endpoint: any;


@Component({
  selector: 'app-pessoa',
  templateUrl: './pessoa.component.html',
  styleUrls: ['./pessoa.component.sass'],
  providers: [PessoaService]

})
export class PessoaComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: PessoaFormComponent;
  @ViewChild('dataList') dataList: PessoaListComponent;

  constructor(private principalService: PessoaService,
    private notifier: NotificationService, @Inject(DOCUMENT) private document: Document,
    private renderer2: Renderer2,) {
    super();
  }
  private readonly baseUrl = environment["endPoint"];
  private loadScript(url) {
    return new Promise((resolve, reject) => {
      const script = this.renderer2.createElement('script');
      script.type = 'text/javascript';
      script.src = url;
      script.text = ``;
      script.async = true;
      script.defer = true;
      script.onload = resolve;
      script.onerror = reject;
      this.renderer2.appendChild(this.document.body, script);
    })
  }

  ngOnInit(): void {
    _api_endpoint = this.baseUrl;
    let apikey = localStorage.getItem('api-key-maps');
    // const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53`;// &callback=initMap";
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&libraries=places&v=weekly&language=pt_BR`;// &callback=initMap";
    //AIzaSyBWukLlF6EwPGPw_OVH9FxMtSX8Y-g7fQ0
    this.loadScript(url).then(() => {
      initMap();
    });
  }

  editMode = false;

  Adding() {
    this.editMode = true;
    this.dataForm.submitted = false;
    this.dataForm.Initialize(0);
  }

  Edit(p) {
    this.editMode = true;
    setTimeout(() => {
      this.dataForm.Initialize(p.id);  
    }, 500);    
  }


  PrintContent() {
    super.onPrintByClass('printer');
  }

  FormCallBack(obj) {

    this.dataList._RefreshData();
    this.editMode = false;
  }

 
 
}
