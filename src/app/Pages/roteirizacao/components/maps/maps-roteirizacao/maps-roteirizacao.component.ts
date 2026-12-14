import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { environment } from 'src/environments/environment';
declare var initMap: any;
declare var _api_endpoint: any;

@Component({
  selector: 'app-maps-roteirizacao',
  templateUrl: './maps-roteirizacao.component.html',
  styleUrls: ['./maps-roteirizacao.component.sass']
})
export class MapsRoteirizacaoComponent implements OnInit {

  constructor(@Inject(DOCUMENT) private document: Document,
    private renderer2: Renderer2,) { }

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

  private readonly baseUrl = environment["endPoint"];
  ngOnInit(): void {
    _api_endpoint = this.baseUrl;
    let apikey = localStorage.getItem('api-key-maps');
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53`;// &callback=initMap";    
    this.loadScript(url).then(() => {
      setTimeout(() => {
        initMap();
      }, 1000);
    });
  }
}
