import { Component, OnInit, ChangeDetectorRef, NgZone, ViewChild } from '@angular/core';
import { RotaDetalhesModalComponent } from '../../../../roteirizacao/rota-detalhes-modal/rota-detalhes-modal.component';
import { colors } from 'src/app/Business/Enums/colos';
import { DetalhesParadaModalComponent } from '../detalhes-parada-modal/detalhes-parada-modal.component';
import { RomaneioService } from 'src/app/Business/DataServices/RomaneioService';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';

declare var ticketSelectorChannel: any;
declare var directionsProcessed: any;
declare var map: any;
declare var estiloGray: any;
declare var estilos: any;
declare var _lastzIndex: any;
declare var _directs: any;
declare var RefreshDirections: any;
declare var $: any;
declare var CSS_COLOR_NAMES: any;
declare var CalcularDistancia: any;
declare var last_marker_opened: any;
declare var google: any;
declare var findVal: any;

@Component({
  selector: 'app-maps-roteirizacao-seletor',
  templateUrl: './maps-roteirizacao-seletor.component.html',
  styleUrls: ['./maps-roteirizacao-seletor.component.sass']
})
export class MapsRoteirizacaoSeletorComponent implements OnInit {
  dataloads = false;
  index = 0;
  PontoSelecionado = null;
  cursing = false;

  @ViewChild("detalhesRota", { static: true }) DetalhesRotaModal: DetalhesParadaModalComponent;
  constructor(private changer: ChangeDetectorRef, private ngZone: NgZone, private romaneioService: RomaneioService,
    private roteirizacaoService: RoteirizacaoService
  ) {
    ticketSelectorChannel.onmessage = async (event) => {
      this.ids = [];
      this.index = 0;
      if (event.data.message = 'add') {
        event.data.id.map(px => {
          this.ids.push({ id: px, cor: CSS_COLOR_NAMES[this.index], selected: true });
          this.index++;
        })
        this.changer.detectChanges();
      }
    }
  }
 
  ids = [];
  ngOnInit(): void {
    // var initi_directions = window.localStorage.getItem('locations');
    //_directs = JSON.parse(initi_directions);
    //RefreshDirections();

    window['angularComponentReferenceDirections'] = { component: this, zone: this.ngZone, ArriveData: (data) => this.ArriveData(data), };
    window['selectionMarkerReference'] = { component: this, zone: this.ngZone, SelectMarker: (data) => this.SelectMarker(data), };
    window['cursingReference'] = { component: this, zone: this.ngZone, ReleasePlay: (data) => this.ReleasePlay(), };
    window['selectionMarkerReference3'] = { component: this, zone: this.ngZone, DeleteMarker: (data) => this.DeleteMarker(data), };
  }


  ReleasePlay() {
    this.cursing = false;
  }


  DeleteMarker(data) {
    this.PontoSelecionado = data;
    let op = [];
    data.documentos.map(px => {
      op.push(px.documentoId)
    });
    this.roteirizacaoService.RemoverDocumentos(op).subscribe(opa => {
      this.OnRemoveDocs();
    });
  }


  SelectMarker(data) {
    this.PontoSelecionado = data;
    this.OpenDetalhesRota();
  }

  ArriveData(data) {
    this.dataloads = false;

    this.ids = [];
    data.map(px => {
      px.route.legs.map(pp => {
        pp.selected = false;
        pp.startselect = false;
      })

      this.ids.push({ id: px.id, cor: px.color, selected: true, summary: px.summary, romaneio: px.romaneio, route: px.route, renderer: px.renderizador, markers: px.markers, info: px.infow, waypoints: px.ways, animator: px.animator, clearAnimations: px.clearAnimations, show: false, chegada: px.chegada, end_origin: px.end_origin });
    });

    //TODO! notas para o mapa em zoom    
    // console.log(this.ids);


    this.ids.map(rt => {
      this.romaneioService.RomaneioTipo(rt.romaneio.romaneioTipoId).subscribe(pa => {
        rt.romaneioTipo = pa;
      })
    })

    this.changer.detectChanges();
    this.dataloads = true;
  }

  ChageMap(ev) {
    var tipo = ev.srcElement.value;
    if (tipo == 'colorido') {
      map.setOptions({ styles: estilos })
    }
    else {
      map.setOptions({ styles: estiloGray })
    }
  }


  AnimateNode(f, index) {
    this.cursing = true;
    var origin = f.route.legs[index].start_location;
    //map.setCenter({ lat: origin.lat(), lng: origin.lng() });
    // map.setZoom(9);

    let coords = f.route.legs[index].steps.flatMap((result) => {
      return result.path;
    });

    f.clearAnimations();
    f.animator(coords);

  }

  lastSel = null;
  SelectNode2(f, lst, n, index) {
    this.lastSel = f;
    if (f.selected == false) return;
    this.Reposition(f.id, true);
    let info = f.info;

    //localizacao do leg-point 
    let loc = { lat: n.end_location.lat(), lng: n.end_location.lng() };
    info.setContent(n.end_address);
    info.close();

    let selectedMarker = null;
    if (index < f.markers.length) {
      if (index == (f.markers.length - 1)) {
        //neste caso como é a ultima posição, é o endereço de chegada e ele não 
        //é processado aqui, pois o endereço de chegada pode ser o mesmo marcador do início algumas vezes        
        // selectedMarker = f.markers[index];
        // loc = { lat: selectedMarker.position.lat(), lng: selectedMarker.position.lng() };
      }
      else {
        let pos = f.route.waypoint_order[index];
        selectedMarker = f.markers[pos + 1];
        loc = { lat: selectedMarker.position.lat(), lng: selectedMarker.position.lng() };
      }
    }
    else {
      //não será nem o primeiro marcador pois não é nesta função que é calculado
      alert('posição do marcador não encontrada!');
    }

    info.setContent(selectedMarker.title);

    // var inicio = f.markers[0].position;
    // var fim = selectedMarker.position;

    // CalcularDistancia(inicio, fim).then(p => {
    //   last_marker_opened = selectedMarker;
    //   let stringContent = "<div>" + selectedMarker.title + ' (' + p + ")" + " <br/> <button style='background-color: steelblue;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px;' onclick='showMaker()'>ver detalhes</button> <div>";
    //   info.setContent(stringContent);

    //   info.setPosition(loc);
    //   info.open(map);
    //   this.PontoSelecionado = selectedMarker;
    // })

    last_marker_opened = selectedMarker;
    //let stringContent = "<div>" + selectedMarker.title + ' (' + selectedMarker.calculos + ")" + " <br/> <button style='background-color: steelblue;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px;' onclick='showMaker()'>ver detalhes</button> <div>";

    let nod = "";
    if (selectedMarker.documentos) nod = findVal(selectedMarker.documentos, 'destinatario').nome;
    let stringContent = "<div>" + nod + '<br/>' + selectedMarker.title + ' (' + selectedMarker.calculos + ")"

      + " <br/> "

      + "<button style='background-color: steelblue;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px;' onclick='showMaker()'>ver detalhes</button> "

      + "<button style='background-color:tomato;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px; margin-right:4px' onclick='removeMarker()'>remover</button> "

      + "<div>";




    info.setContent(stringContent);

    info.setPosition(loc);
    info.open(map);
    this.PontoSelecionado = selectedMarker;



    lst.map(p => {
      p.selected = false;
      p.startselect = false;
    });







    setTimeout(() => {
      n.selected = true;

      map.setCenter({ lat: n.end_location.lat(), lng: n.end_location.lng() });
      map.setZoom(14);

    }, 10);
  }


  SelectNode(f, lst, n, index) {
    this.lastSel = f;
    if (f.selected == false) return;

    this.Reposition(f.id, true);
    let info = f.info;

    //localizacao do leg-point 
    let loc = { lat: n.end_location.lat(), lng: n.end_location.lng() };
    info.setContent(n.end_address);
    info.close();

    let selectedMarker = f.markers[index + 1];
    loc = { lat: selectedMarker.position.lat(), lng: selectedMarker.position.lng() };

    info.setContent(selectedMarker.title);

    var inicio = f.markers[0].position;
    var fim = selectedMarker.position;

    CalcularDistancia(inicio, fim).then(p => {
      last_marker_opened = selectedMarker;
      //let stringContent = "<div>" + selectedMarker.title + ' (' + p + ")" + " <br/> <button style='background-color: steelblue;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px;' onclick='showMaker()'>ver detalhes</button> <div>";

      let nod = "";
      if (selectedMarker.documentos) nod = findVal(selectedMarker.documentos, 'destinatario').nome;
      let stringContent = "<div>" + nod + '<br/>' + selectedMarker.title + ' (' + selectedMarker.calculos + ")"

        + " <br/> "

        + "<button style='background-color: steelblue;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px;' onclick='showMaker()'>ver detalhes</button> "

        + "<button style='background-color:tomato;color: white;float: right;border: none;height: 30px;border-radius: 4px;margin-top: 10px; margin-right:4px' onclick='removeMarker()'>remover</button> "

        + "<div>";


      info.setContent(stringContent);

      info.setPosition(loc);
      info.open(map);
      this.PontoSelecionado = selectedMarker;





    })


    lst.map(p => {
      p.selected = false;
      p.startselect = false;
    });


    setTimeout(() => {
      n.selected = true;

      map.setCenter({ lat: n.end_location.lat(), lng: n.end_location.lng() });
      map.setZoom(14);

    }, 10);
  }

  SelectStart(f, lst, n) {
    if (f.selected == false) return;

    let info = f.info;
    let loc = { lat: n.start_location.lat(), lng: n.start_location.lng() };
    info.setPosition(loc);
    info.setContent(n.start_address);
    info.open(map);

    lst.map(p => {
      p.selected = false;
      p.startselect = false;
    });

    setTimeout(() => {
      n.startselect = true;
      map.setCenter({ lat: n.start_location.lat(), lng: n.start_location.lng() });
      map.setZoom(14);
    }, 10);
  }


  OpenDetalhesRota() {

    // let dataExchange={
    //   romaneio:selectedMarker.romaneio,
    //   documentos:selectedMarker.documentos
    // }


    this.changer.detectChanges();
    this.DetalhesRotaModal.open();
  }

  GetTempoTotal(legs) {
    let total = 0;
    legs.map(p => {
      total += p.duration.value;
    })
    let base = total / 60;
    if (base > 60) {
      base = base / 60;
      return Number.parseFloat(base.toString()).toFixed(2) + ' h/min';
    }
    else {
      return Number.parseFloat(base.toString()).toFixed(2) + ' h/min';
    }


  }

  GetDistanciaTotal(legs) {
    let total = 0;
    legs.map(p => {
      total += p.distance.value;
    })
    let base = (total / 100) / 10;
    return Number.parseFloat(base.toString()).toFixed(0) + " Kms";
  }

  OnSelect(f) {
    var vr = f.srcElement.value;
    var chk = f.target.checked;
    this.Reposition(vr, chk);
    if (this.lastSel != null) {
      this.lastSel.info.close();
    }
  }

  Reposition(vr, chk) {
    directionsProcessed.map(px => {
      if (px.id.toString() == vr.toString()) {
        px.setVisibility(chk);
        if (chk == true) {
          _lastzIndex++;
          var optionsRender = {
            suppressMarkers: true, preserveViewport: true,
            polylineOptions: {
              strokeColor: px.color,
              strokeWeight: 4,
              zIndex: _lastzIndex,
              strokeOpacity: 0.7
            },
            optimizeWaypoints: true,
          }

          px.renderizador.setOptions(optionsRender);
        }
      }
    })
  }
  GetMotorista(f) {
    if (f.romaneio && f.romaneio.romaneioCarga && f.romaneio.romaneioCarga.veiculo && f.romaneio.romaneioCarga.veiculo.motorista && f.romaneio.romaneioCarga.veiculo.motorista.pessoa) {
      return f.romaneio.romaneioCarga.veiculo.motorista.pessoa.nome;
    }
    else
      return '---';
  }

  GetVeiculoInfo(f) {
    if (f.romaneio && f.romaneio.romaneioCarga && f.romaneio.romaneioCarga.veiculo && f.romaneio.romaneioCarga.veiculo.veiculo) {
      return f.romaneio.romaneioCarga.veiculo.veiculo;
    }
    else
      return null;
  }

  GetRomaneioTipo(ff) {

    if (ff.romaneioTipo)
      return ff.romaneioTipo.descricao;
    else return "---";
  }

  OpenDetalhesNota(f) {

    //this.changer.detectChanges();       
    this.PontoSelecionado = f;
    this.DetalhesRotaModal.data = f;
    this.DetalhesRotaModal.openLarge();
  }

  OnRemoveDocs() {

    try {
      this.DetalhesRotaModal.Close();
    }
    catch (e) { }
    
    setTimeout(() => {
      directionsProcessed.map(px => {
        px.clearMap();
      });

      directionsProcessed = [];
      RefreshDirections();
    }, 500);
  }



  //   if (px.id==this.PontoSelecionado.romaneio.id)
  //    console.log(px);
  // })

  //RefreshDirections();  
  getNumberDoc(f, i) {
    let str = '';
    f.markers[i + 1].documentos.map(p => {
      str += p.documento.documento.numero + ", ";
    })
    if (str != '') str = str.substring(0, str.length - 2);
    return str;
  }
  getDestinatario(f, i) {
    try {
      return f.markers[i + 1].documentos[0].documento.documento.destinatario.nome;
    }
    catch (e) {
      return "";
    }
  }

}
