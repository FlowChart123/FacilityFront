import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, EventEmitter, Inject, NgZone, OnInit, Output, Renderer2, ViewChild } from '@angular/core';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { environment } from 'src/environments/environment';
import { DetalhesParadaModalComponent } from '../maps/components/detalhes-parada-modal/detalhes-parada-modal.component';
import { EnderecoNormalizadorRoteirizacaoModalComponent } from '../detalhes/endereco-normalizador-roteirizacao-modal/endereco-normalizador-roteirizacao-modal';
declare var _api_endpoint: any;
declare var initMapAux: any;
declare var SetDirections2: any;
declare var RenderDinamico: any;
@Component({
  selector: 'app-mapa-dinamico-preview',
  templateUrl: './mapa-dinamico-preview.component.html',
})
export class MapaDinamicoPreviewComponent implements OnInit, AfterViewInit {


  @Output() OnDeleteMarker = new EventEmitter<any>();
  @Output() OnCheckEnderecos = new EventEmitter<any>();
  @Output() OnEnderecosCorrigidos = new EventEmitter<any>();

  @ViewChild("detalhesRota", { static: true }) DetalhesRotaModal: DetalhesParadaModalComponent;
  @ViewChild("normalizador", { static: true }) normalizador: EnderecoNormalizadorRoteirizacaoModalComponent;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer2: Renderer2,
    private _roteirizacao: RoteirizacaoService,
    private ngZone: NgZone,) { }




  ngOnInit(): void {

    window['referenceDinamico1'] = { component: this, zone: this.ngZone, DeleteDestinatario: (el) => this.DeleteDestinatario(el), };
    window['referenceDinamico2'] = { component: this, zone: this.ngZone, SelectMarker: (data) => this.SelectMarker(data), };
  }

  DeleteDestinatario(id) {
    this.OnDeleteMarker.emit(id);
  }

  PontoSelecionado = null;
  SelectMarker(data) {
    this.PontoSelecionado = data;
    this.OpenDetalhesRota();
  }
  OpenDetalhesRota() {
    this.DetalhesRotaModal.open();
  }

  ngAfterViewInit(): void {
    //this.IniciarMapa();
  }
  private loadScript(url) {
    return new Promise((resolve, reject) => {
      const script = this.renderer2.createElement("script");
      script.type = "text/javascript";
      script.src = url;
      script.text = ``;
      script.async = true;
      script.defer = true;
      script.onload = resolve;
      script.onerror = reject;
      this.renderer2.appendChild(this.document.body, script);
    });
  }

  private readonly baseUrl = environment["endPoint"];
  IniciarMapa(): void {
    _api_endpoint = this.baseUrl;
    let apikey =localStorage.getItem("api-key-maps");    
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR&libraries=places`; // &callback=initMap";
    this.loadScript(url).then(() => {
      setTimeout(() => {              
        initMapAux();
      }, 0);
    });
  }


  openNormalizador(){
      this.normalizador.open();    
      this.normalizador.AutoComplete();
      //this.normalizador.setData(this.notfound_address); 
  }

  qtdEnviado=0;
  encontrados=0;
  notfound_address=[];
  SetData(d) {   
    this.notfound_address=[];    
    if (d && d.docs) {         
      this.qtdEnviado=d.docs.toString().split(',').length;      
      this._roteirizacao.MapaDinamico(d).subscribe(l => {        
        this.encontrados=l.rotas.length;
        RenderDinamico(l, 'red', 1)        

        //verificar se ha endereços não encontrados
        let notfound=0;
        
        l.rotas.map(pxx=>{
          if (pxx.location.status==false){ 
            notfound=1;
            this.notfound_address.push(pxx);
          }
        });        
        if (notfound==1){
          this.OnCheckEnderecos.emit(this.notfound_address.length);
          this.normalizador.open();    
          this.normalizador.setData(this.notfound_address);          
        }
      });
    }
    else {
      RenderDinamico(null, 'red', 1)
    }
  }

  OnConfirm(){
    this.OnEnderecosCorrigidos.emit(null);
  }
}
