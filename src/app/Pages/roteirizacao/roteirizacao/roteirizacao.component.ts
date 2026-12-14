import { DOCUMENT, formatDate } from "@angular/common";
import { NgZone, Renderer2 } from "@angular/core";
import { environment } from "src/environments/environment";

declare var _api_endpoint: any;
declare var findVal: any;
declare var CalculateEndPoint: any;
declare var _selecionModeKanban: any;
declare var _ids_kanban: any;
declare var GetStructure: any;
declare var __enderecoMotorista: any;

import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { SharedData } from 'src/app/Business/Services/SharedData';
import { formatNumber } from '@angular/common';
import { Inject, LOCALE_ID } from '@angular/core';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { RoteirizacaoKanbanComponent } from '../components/detalhes/roteirizacao-kanban/roteirizacao-kanban.component';
import { RomaneioService } from 'src/app/Business/DataServices/RomaneioService';
import { VeiculoService } from 'src/app/Business/DataServices/VeiculoService';
import { Router } from '@angular/router';
import { RoteirizarSelectPanelComponent } from '../components/roteirizar-select-panel/roteirizar-select-panel.component';
import { RotaDetalhesModalComponent } from './rota-detalhes-modal/rota-detalhes-modal.component';
import { Subject } from 'rxjs';
import { MapaDinamicoPreviewComponent } from "../components/mapa-dinamico-preview/mapa-dinamico-preview.component";
import { VeiculoTntService } from "src/app/Business/DataServices/VeiculoTntService";


declare var $: any;
declare var window_map: any;
declare var FindKanbanValue: any;
declare var deselectAll: any;
declare var _urldomain: any;

@Component({
  selector: "app-roteirizacao",
  templateUrl: "./roteirizacao.component.html",
  styleUrls: ["./roteirizacao.component.sass"],
  providers: [
    RoteirizacaoService,
    SharedData,
    RomaneioService,
    EventEmitterService,
    VeiculoService,
  ],
})
export class RoteirizacaoComponent implements OnInit {
  @ViewChild("painelKanban") painelKanban: RoteirizacaoKanbanComponent;
  @ViewChild("painelSeletor") painelSeletor: RoteirizarSelectPanelComponent;
  @ViewChild("mapaDinamicoComponent") mapaDinamicoComponent: MapaDinamicoPreviewComponent;
  @ViewChild("detalhesRota", { static: true }) DetalhesRotaModal: RotaDetalhesModalComponent;

  tabindex = 0;
  selectedCount = 0;
  tipoRomaneio = null;
  tiposRomaneio = [];
  dataRomaneio = "2024-03-18";
  tiposVeiculo = [];
  tipoVeiculo = null;
  tipoVeiculoObj = null;
  tipoVeiculoNome = "";
  veiculos = [];
  veiculo = "00000000-0000-0000-0000-000000000000";
  veiculoNome = "";
  inicioJornadaData = this.setDate(new Date());
  inicioJornadaHorario = "12:00";
  terminoJornadaData = this.setDate(new Date());
  terminoJornadaHorario = "18:00";
  tipoPartida = "2";
  tipoChegada = "3";
  tiposPartida = [];
  tiposChegada = [];
  NotaSelecionada = null;
  SearchKanban = "";
  saldoRomaneio: any;
  romaneioEdicao = null;

  setDate(today) {
    return (
      today.getFullYear() +
      "-" +
      ("0" + (today.getMonth() + 1)).slice(-2) +
      "-" +
      ("0" + today.getDate()).slice(-2)
    );
  }

  constructor(
    @Inject(LOCALE_ID) public locale: string,
    @Inject(DOCUMENT) private document: Document,
    private _roteirizacao: RoteirizacaoService,
    private router: Router,
    private changer: ChangeDetectorRef,
    private romaneioService: RomaneioService,
    private veiculoService: VeiculoService,
    private veiculoTntService: VeiculoTntService,
    private renderer2: Renderer2,
    private ngZone: NgZone
  ) {
    window["angularComponentReferenceTick"] = {
      component: this,
      zone: this.ngZone,
      UpdateCount: () => this.UpdateCount(),
    };
  }



  _freteCalculado$ = new Subject<boolean>();
  firstopen = false;
  volatile_weight = "0%";
  volatile_ship = "0%";

  tabid = 1;

  ngOnInit(): void {

    this._freteCalculado$.subscribe(p => {
      this.freteCalculado = p;
    });


    setTimeout(() => {
      this.mapaDinamicoComponent.IniciarMapa();
    }, 1000);


    setTimeout(() => {
      //o conteudo o tab tem que ser lido com o active tab
      //depois que foi lido pode voltar ao default 0
      this.tabid = 0;
    }, 2000);

    _urldomain = environment.domain;
    EventEmitterService.get('saldoRomaneio').subscribe(px => {
      this.saldoRomaneio = px;
      this.romaneioEdicao = null;
      if (px != null) {
        this.GerarMapaDinamico();
      }
      if (px != null && px.edicao == true) {
        //ou seja se tem a variavel romaneio, então é edição de romaneio        
        this.tipoRomaneio = px.romaneio.romaneioTipoId;
        this.dataRomaneio = formatDate(px.romaneio.dataEmissao, 'yyyy-MM-dd', 'en');
        this.tipoVeiculo = px.romaneio.carga.veiculoTipoId;
        this.inicioJornadaData = formatDate(px.romaneio.carga.jornadaInicioData, 'yyyy-MM-dd', 'en');
        this.terminoJornadaData = formatDate(px.romaneio.carga.jornadaFinalData, 'yyyy-MM-dd', 'en');
        this.veiculo = px.romaneio.carga.veiculoId;
        this.tipoPartida = px.romaneio.carga.tipoPartidaRotaId;
        this.tipoChegada = px.romaneio.carga.tipoChegadaRotaId;
        this.romaneioEdicao = px.romaneio;
        this.SelectTab(0);
      }

      setTimeout(() => {
        this.Calcular();
      }, 500);


    });
    EventEmitterService.get('rightpanel').subscribe(px => {
      this._freteCalculado$.next(false);
      if (px != null) {
        this.ToggleRight();
      }
      else {
        if (this.firstopen == false) {
          this.firstopen = true;
          this.ToggleRight();
        } else {
          //here no
        }
      }
    });
    EventEmitterService.get("DetalhesNota").subscribe(px => {
      //abre os detalhes da nota igual faria no documento, onde se chama 
      //o resumo
      this.PreviewNotaDetalhes(px);
    });

    this.romaneioService.TiposRomaneio().subscribe((p) => {
      this.tiposRomaneio = p;
      if (p.length > 0) this.tipoRomaneio = p[0].id;
    });

    this.veiculoService.VeiculosTipo().subscribe((p) => {
      this.tiposVeiculo = p;

      if (p.length > 0) {
        this.selectTipoVeiculo(p[1], false);
      }
    });

    this._roteirizacao.ListTipoPartidaChegada().subscribe((px) => {
      let tp = px.filter((a) => {
        return a.tipo == "Partida";
      });
      let tc = px.filter((b) => {
        return b.tipo == "Chegada";
      });

      this.tiposPartida = tp;
      this.tiposChegada = tc;
    });
    //INICIAR MAPA  ESTA NO COMPONENTE MAPA-DINAMICO-PREVIEW
  }


  OnSelectReport(q) {
    let arr = _ids_kanban.toString().split(",");
    let count = arr.length;
    if (arr.length == 0) return;
    arr.map((ac) => {
      ac = ac.replace("'", "");
    });
    let url =
      _urldomain + "ImpressoRomaneio?id=" + _ids_kanban + "&orderby=" + q;
    window.open(url, "_blank");
  }

  DownloadFile(f) {
    let arr = _ids_kanban.toString().split(",");
    let count = arr.length;
    if (arr.length == 0) return;
    arr.map((ac) => {
      ac = ac.replace("'", "");
    });
    let url =
      _urldomain +
      "ImpressoRomaneio/ToJson?id=" +
      _ids_kanban +
      `&format=${f}&orderby=` +
      0;
    window.open(url, "_blank");
  }

  MoveSelectedCards(idcol) {
    // let arr = _ids_kanban.toString().split(",");
    // if (arr.length == 0) return;

    let arr = _ids_kanban.toString().split(",");
    if (arr.length == 0) return;

    arr.map((ac) => {
      ac = ac.replace("'", "");
    });

    let _tmpx = [];

    _tmpx.push({
      id: idcol,
      guids: arr,
    });
    this.romaneioService.UpdateKanban(_tmpx).subscribe((px) => {
      //console.log('Kanban atualizado!');
      this.painelKanban.Inicialize();
    });
  }

  GetColunas() {
    return this.painelKanban.colunas;
  }

  GetTiposPartida() {
    if (this.veiculos.length == 0) {
      this.tiposPartida = this.tiposPartida.filter((ph) => {
        return ph.id != 1;
      });
    }
    return this.tiposPartida;
  }

  GetTiposChegada() {
    if (this.veiculos.length == 0) {
      this.tiposChegada = this.tiposChegada.filter((ph) => {
        return ph.id != 4;
      });
    }

    return this.tiposChegada;
  }

  drop_tipos_veiculo = false;
  drop_veiculos = false;

  ShowTiposVeiculo() {
    this.HideDrop(2);
    if (this.drop_tipos_veiculo == false) {
      $(".drop-tv").css("visibility", "visible !important");
      $(".drop-tv").addClass("force-visibility");
      this.drop_tipos_veiculo = true;
    } else {
      $(".drop-tv").removeClass("force-visibility");
      $(".drop-tv").css("visibility", "hidden");

      this.drop_tipos_veiculo = false;
    }
  }


  OpenDetalhesNota(f) {
    this.NotaSelecionada = f;
    this.DetalhesRotaModal.data = f;
    this.DetalhesRotaModal.editMode = this.romaneioEdicao != null;
    this.DetalhesRotaModal.data.veiculo = this.veiculoNome;
    this.DetalhesRotaModal.openLarge();
  }

  ShowVeiculos() {
    this.HideDrop(1);
    if (this.drop_veiculos == false) {
      $(".drop-veiculo").css("visibility", "visible !important");
      $(".drop-veiculo").addClass("force-visibility");
      this.drop_veiculos = true;
    } else {
      $(".drop-veiculo").removeClass("force-visibility");
      $(".drop-veiculo").css("visibility", "hidden");

      this.drop_veiculos = false;
    }
  }

  selectTipoVeiculo(ev, abrir = true) {
    if (this.saldoRomaneio && this.saldoRomaneio.saldoRomaneio.totais)
      this.saldoRomaneio.saldoRomaneio.totais.freteTotal = null;

    this.tipoVeiculo = ev.id;
    this.tipoVeiculoObj = ev;
    let capacidade = ev.capacidadeKg != null ? ev.capacidadeKg : "0";
    this.tipoVeiculoNome = ev.nome + " - " + capacidade + " Kg";


    this.GetVeiculosPorTipo(ev.id);

    if (abrir == true) this.ShowTiposVeiculo();

    this.Calcular();
  }

  GetVeiculosPorTipo(id) {
    let filial = localStorage.getItem("filial-selecionada");
    this.veiculoService.VeiculosPorTipo(id, filial).subscribe((px) => {
      this.veiculos = px;
      if (px.length > 0) {
        //this.SelectVeiculo(px[0],true);
      } else {
      }

      this.veiculos.splice(0, 0, {
        id: "00000000-0000-0000-0000-000000000000",
        motorista: "Veículo não informado",
        placa: "---",
      });
      this.veiculo = "00000000-0000-0000-0000-000000000000";
      this.veiculoNome = "Veículo não informado";
      this.Calcular();
    });
  }

  NegarRomaneio() {
    // var pesoVeiculo = this.tipoVeiculoObj.capacidadeKg
    // var pesoTotal = this.getSaldoRomaneio().totais.pesoTotal;

    // if (pesoVeiculo < pesoTotal) {
    //   return true;
    // }
    // else {
    //   return false;
    // }
    //return false; // edvaldo pediu para desbloquear isso de momento.

    // if (this.ExibirCalculoFrete() == true) {
    //   if (this.freteCalculado == false) return true;
    //   return false;
    // }
    // else return false;
    return false;
  }

  SelectVeiculo(ev, keepclose = false) {
    if (this.saldoRomaneio && this.saldoRomaneio.saldoRomaneio.totais)
      this.saldoRomaneio.saldoRomaneio.totais.freteTotal = null;

    this.veiculo = ev.id;
    this.veiculoNome = ev.placa + " - " + ev.motorista;

    //pegar o endereço do veiculo se o tipo de chegada for endereço do motorista
    if (this.tipoChegada.toString() == "4") { //endereco motorista

    }

    // this.veiculoTntService.LoadEnderecoVeiculo(ev.id).subscribe(px=>{
    //   __enderecoMotorista=px;
    //   //console.log('Enderecodco motorista: ', px);
    // })


    //ao selecionar o veiculo iremos por o frete la no shared.saldoRomaneio para evitar muitas chamadas
    if (keepclose == false) this.ShowVeiculos();


    this.Calcular();
  }


  Processando = false;
  TotalProcesso = 0;
  freteCalculado = false;

  resetFrete() {
    this.TotalProcesso = this.saldoRomaneio.saldoRomaneio.items.length;
    this.saldoRomaneio.saldoRomaneio.totais.freteTotal = {
      diaria: 9,
      ajudante: 0,
      valorPorEntrega: 0,
      valorKm: 0
    };
  }


  GerarMapaDinamico() {
    setTimeout(() => {
      let dest = '';
      if (this.saldoRomaneio && this.saldoRomaneio.saldoRomaneio.items) {
        this.saldoRomaneio.saldoRomaneio.items.map(px => {
          dest += " '" + px.destinatarioId + "'" + ',';
        });

        let ob = {
          docs: dest.substring(0, dest.length - 1)
        };
        this.mapaDinamicoComponent.SetData(ob);

      }
      else {
        this.mapaDinamicoComponent.SetData([]);
      }
    }, 1000);


  }
  Calcular() {
    //CALCULAR PESO
    if (this.saldoRomaneio && this.saldoRomaneio.saldoRomaneio.totais) {
      this.saldoRomaneio.saldoRomaneio.totais.pesoTotal = 0;
      this.saldoRomaneio.saldoRomaneio.items.map((px) => {
        //calculo do peso
        this.saldoRomaneio.saldoRomaneio.totais.pesoTotal += px.pesoTotal;
        let peso_carga = this.saldoRomaneio.saldoRomaneio.totais.pesoTotal;

        if (peso_carga == null) peso_carga = 0;
        let peso_veiculo = 0;

        if (this.tipoVeiculoObj != null) {
          peso_veiculo = this.tipoVeiculoObj.capacidadeKg;
        } else {
          peso_veiculo = this.tipoVeiculoObj.capacidadeKg;
        }

        let percentual = (peso_carga / peso_veiculo) * 100;
        if (percentual <= 100) {
          this.volatile_weight = percentual.toFixed(0) + "%";
        } else {
          this.volatile_weight = "100%";
        }
      });
    }


    this.calcularFrete().then((p) => {
      if (p != null) {
        this.GetVolatileShip();
      }
    });
  }



  GerarRomaneio() {
    let obj = this.getSaldoRomaneio();
    let ordem = 0;
    let newDocs = [];
    obj.saldoRomaneio.items.map(px => {
      ordem++;
      let ids = [];
      px.detalhes.map(det => {
        //ids.push(det.documentoId); //ANTES ERA DBO, EDVALDO MUDOU PARA TNT
        ids.push(det.documento.documento1s[0].id)
      })
      ids.map(i => {
        let ob = { id: i, ordemParada: ordem };
        newDocs.push(ob);
      })
    })
    //mudei o tipo de array do documentos, pois vai agora junto a ordem e não apenas o id
    obj.documentos = newDocs;

    let carga = {};

    if (obj.totais) {
      carga = {
        pesoBruto: obj.totais && obj.totais.pesoTotal ? obj.totais.pesoTotal : 0,
        metragemCubica: obj.totais.cubagemTotal,
        paradas: 1,
        distanciaKm: 0,
        veiculoTipoId: this.tipoVeiculo,
        veiculoId: this.veiculo,
        jornadaInicioData: this.inicioJornadaData,
        jornadaInicioHora: this.inicioJornadaHorario,
        jornadaFinalData: this.terminoJornadaData,
        jornadaFinalHora: this.terminoJornadaHorario,
        tipoPartidaRotaId: this.tipoPartida,
        tipoChegadaRotaId: this.tipoChegada,
      };
    }

    else {
      console.log(obj);
      carga = {
        pesoBruto: 0,
        metragemCubica: 0,
        paradas: 1,
        distanciaKm: 0,
        veiculoTipoId: this.tipoVeiculo,
        veiculoId: this.veiculo,
        jornadaInicioData: this.inicioJornadaData,
        jornadaInicioHora: this.inicioJornadaHorario,
        jornadaFinalData: this.terminoJornadaData,
        jornadaFinalHora: this.terminoJornadaHorario,
        tipoPartidaRotaId: this.tipoPartida,
        tipoChegadaRotaId: this.tipoChegada,
      };

    }
    obj.dataEmissao = this.dataRomaneio;
    obj.romaneioTipoId = this.tipoRomaneio;
    obj.romaneioCarga = carga;
    let filialId = localStorage.getItem("filial-selecionada");
    obj.filialId = filialId;
    //console.log(obj);
    //return;
    this.romaneioService.InsertOrUpdate(obj).subscribe((p) => {



      this.saldoRomaneio = null;
      EventEmitterService.get("clear").emit(null);
      this.painelSeletor.Reset();
      this.ToggleRight();
      this.ScrollElement();
      this.painelSeletor.LoadSelects(1, false);
      this.painelSeletor.TogglePanel();
    });
  }


  processTempo(total) {
    let base = total / 60;
    if (base > 60) {
      base = base / 60;
      return Number.parseFloat(base.toString()).toFixed(2);
    } else {
      return Number.parseFloat(base.toString()).toFixed(2);
    }
  }

  processDistancia(total) {
    let base = total / 100 / 10;
    return Number.parseFloat(base.toString()).toFixed(0);
  }

  getSaldoRomaneio() {
    return this.saldoRomaneio as any;
  }

  GetSelectionMode() {
    return _selecionModeKanban;
  }
  SetSelectionMode(d) {
    _selecionModeKanban = d;
    this.selectedCount = 0;
    deselectAll();
  }

  UpdateCount() {
    this.selectedCount = $(".card-board-selected").length;
  }
  GetSelectionCount() {
    return this.selectedCount;
  }

  GetTitleDocs(f) {
    var docs = "";
    f.detalhes.map((px) => {
      docs += px.documento.numero + ", ";
    });
    if (docs.length > 0) docs = docs.slice(0, -2);
    return docs;
  }

  NumberFmt(d) {
    return formatNumber(d, this.locale, "0.1-2");
  }

  showButtonResume = true;

  SelectTab(ev) {
    this.tabindex = ev;
    if (ev == 2) {
      //painel do kanban
      setTimeout(() => {
        this.painelKanban.Inicialize();
      }, 20);
      this.showButtonResume = false;
    } else if (ev == 0) {
      this.showButtonResume = true;
    }
  }

  ToggleRight() {
    $(".right-container").toggleClass("open", "");
    $(".customizer-links").toggleClass("open", "");
  }

  ScrollElement() {
    setTimeout(() => {
      // let t = document.getElementById('exibicaoTarget');
      // t.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
      $(function () {
        $("html").scrollTop(0);
      });
    }, 250);
  }

  ExibirCalculoFrete() {
    if (this.tipoRomaneio == 10 || this.tipoRomaneio == 80) {
      return true;
    }
    else {
      return false;
    }
  }
  OpenMap() {
    window_map = window.open("./../mapa", "_blank");
  }

  SearchInKanban(f) {
    FindKanbanValue(this.SearchKanban);
  }

  GetVolatileShip() {
    if (
      this.painelSeletor &&
      this.painelSeletor.vexItem &&
      this.saldoRomaneio &&
      this.saldoRomaneio.saldoRomaneio.totais
    ) {
      if (this.saldoRomaneio.saldoRomaneio.totais.freteTotal != null) {
        let freteVex = this.painelSeletor.vexItem;
        let percent =
          (parseFloat(this.saldoRomaneio.saldoRomaneio.totais.freteTotal.valorKm) /
            freteVex.frete) *
          100;
        let resultShip = (this.volatile_ship = percent.toFixed(3));
        if (parseInt(resultShip) >= 100) {
          this.volatile_ship = "100%";
        } else {
          this.volatile_ship = resultShip + "%";
        }
      }
    }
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

  HideDrop(id) {
    if (id == 0 || 1) {
      //hide tipo_veiculo
      $(".drop-tv").removeClass("force-visibility");
      $(".drop-tv").css("visibility", "hidden");
      this.drop_tipos_veiculo = false;
    }
    if (id == 0 || 2) {
      //veiculos
      $(".drop-veiculo").removeClass("force-visibility");
      $(".drop-veiculo").css("visibility", "hidden");
      this.drop_veiculos = false;
    }
  }

  CloseDrops(ev) {

    if (ev.srcElement.className != 'dropdown-btn') {
      this.HideDrop(0);
    }
  }

  OnDeleteMarker(mk) {
    this.painelSeletor.UsetDestinatariosForAll(mk.destinatarioId);
  }


  calcularFrete() {
    // if (this.Processando == true) return;
    this.Processando = true;
    let myPromise = new Promise((resolveMain, rejectMain) => {
      let filial = localStorage.getItem("filial-selecionada");
      if (this.saldoRomaneio && this.saldoRomaneio.saldoRomaneio.items) {
        this.resetFrete();
        this.saldoRomaneio.saldoRomaneio.items.map((px) => {
          //aqui vai chamar o metodo para calcular a distancia e o tempo
          //console.log(px);
          let __endereco = findVal(px, "endereco");

          let ini = { lat: -23.4096138, lng: -46.8359744 };
          let fim = { lat: __endereco.latitude, lng: __endereco.longitude };

          // console.log(fim);
          CalculateEndPoint(ini, fim).then((e) => {
            let totalTempo = 0;
            let totalDistance = 0;
            e.route.legs.map((rt) => {
              totalTempo += rt.duration.value;
              totalDistance += rt.distance.value;
            });

            px.tempoTotal = this.processTempo(totalTempo);
            px.distanciaTotal = this.processDistancia(totalDistance);
            //console.log('calculo do edpoint efetivado: ', px);
            //AGORA COM O OS VALORES DE RETORNO EM MÃOS, CALCULAR O FRETE
            this.TotalProcesso--;
            if (this.TotalProcesso == 0) {
              let dt = 0;
              let par = 0;
              let pes = 0;
              this.saldoRomaneio.saldoRomaneio.items.map((hh) => {
                dt += parseFloat(hh.distanciaTotal);
                pes += hh.pesoTotal;
                par++;
              });

              let frete = 0;
              let send = {
                filialId: filial,
                veiculoId:
                  this.veiculo != null
                    ? this.veiculo
                    : "00000000-0000-0000-0000-000000000000",
                veiculoTipoId: this.tipoVeiculo,
                paradas: par,
                pesoTotal: pes,
                kmTotal: dt,
              };

              this.veiculoService.CalcFrete(send).subscribe((p) => {
                if (p != null) {
                  this.saldoRomaneio.saldoRomaneio.totais.freteTotal = p;
                }
                else {
                  this.resetFrete();
                }
                this.Processando = false;
                var res = this.saldoRomaneio.saldoRomaneio.items.sort((a, b) => parseInt(a.distanciaTotal) - parseInt(b.distanciaTotal));
                this._freteCalculado$.next(true);
                resolveMain(true);
              });
            }
          });
        });
      } else {
        resolveMain(null);
      }
    });
    return myPromise;
  }

  OnNotaRemovida(ev) {
    this.painelKanban.editRomaneio(this.romaneioEdicao.id);//para reler e enviar de volta
    this.DetalhesRotaModal.close();
    setTimeout(() => {
      $(".right-container").addClass("open");
      $(".customizer-links").addClass("open");
    }, 1500);

  }

  qtdErros = 0;
  OnCheckEnderecos(qtd) {
    this.qtdErros = qtd;
  }

  CorrigirEnerecos() {
    this.mapaDinamicoComponent.openNormalizador();
  }

  OnEnderecosCorrigidos() {
    this.GerarMapaDinamico();
  }

  PreviewNotaDetalhes(doc) {
    
    let id = "'" + doc.documentoIdB + "'";
    let _docs = [];
    _docs.push(doc.documentoIdB);

    let vr = {
      docs: id
    }

    this._roteirizacao.RomaneioSaldo(vr).subscribe(px => {
      let saldo = {
        saldoRomaneio: px,
        documentos: _docs,
        romaneio: null,
        edicao: false
      };              
      let f=saldo.saldoRomaneio;
      let item=f.items[0];
      this.OpenDetalhesNota(item);            
      
    });

  }
}
