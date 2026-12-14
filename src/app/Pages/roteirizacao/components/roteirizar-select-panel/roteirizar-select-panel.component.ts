import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { formatNumber } from '@angular/common';
import { Inject, LOCALE_ID } from '@angular/core';

import { RoteirizacaoDetalhesService } from 'src/app/Business/DataServices/RoteirizacaoDetalhesService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { SharedData } from 'src/app/Business/Services/SharedData';
import { RoteirizacaoDocumentosService } from 'src/app/Business/DataServices/RoteirizacaoDocumentosService';
import { GridDocumentDetailsComponent } from '../detalhes/documentos_detalhes/grid-document-details/grid-document-details.component';
import { ThemeService } from 'ng2-charts';
import { LastmileGridComponent } from '../detalhes/lastmile-grid/lastmile-grid.component';
import { BasecepGridComponent } from '../detalhes/basecep-grid/basecep-grid.component';
import { DestinatarioGridComponent } from '../detalhes/destinatario-grid/destinatario-grid.component';
import { FilialDestinoGridComponent } from '../detalhes/filial-destino-grid/filial-destino-grid.component';
import { UfMunicipioGridComponent } from '../detalhes/uf-municipio-grid/uf-municipio-grid.component';
import { E } from '@angular/cdk/keycodes';
import { IRoteirizacaoDetalhe } from 'src/app/Business/Interfaces/IRoteirizacaoDetalhes';

declare var $: any;

@Component({
  selector: 'app-roteirizar-select-panel',
  templateUrl: './roteirizar-select-panel.component.html',
  styleUrls: ['./roteirizar-select-panel.component.sass'],
  providers: [RoteirizacaoService, RoteirizacaoDetalhesService, RoteirizacaoService, RoteirizacaoDocumentosService, EventEmitterService, SharedData]
})
export class RoteirizarSelectPanelComponent implements OnInit {
  @ViewChild("doclist") doclist: GridDocumentDetailsComponent;
  @ViewChild("lastMileGrid") lastMileGrid: LastmileGridComponent;
  @ViewChild("baseCepGrid") baseCepGrid: BasecepGridComponent;
  @ViewChild("destinatarioGrid") destinatarioGrid: DestinatarioGridComponent;
  @ViewChild("filialDestinoGrid") filialDestinoGrid: FilialDestinoGridComponent;
  @ViewChild("ufMunicipioGrid") ufMunicipioGrid: UfMunicipioGridComponent;
  @ViewChild("documentoGeralGrid") documentoGeralGrid: GridDocumentDetailsComponent;
  
  constructor(
    private _service: RoteirizacaoService,
    private _serviceDetalhes: RoteirizacaoDetalhesService,
    private _serviceDoc: RoteirizacaoDocumentosService,
    private roteirizacaoService: RoteirizacaoService,
    private _changer: ChangeDetectorRef,
    @Inject(LOCALE_ID) public locale: string,
  ) {
    EventEmitterService.get('statement').subscribe(p => {      
      this.LoadSelects(1, false);
    })    
  }

  selection = 1;

  status = '10';
  listStatus = [];
  planta = '0';
  plantaName = '---';

  agrupamento = '2';
  exibicao = 'LastMile';

  checkAllOrigem = false;
  checkAllDestino = false;
  checkAllCanais = false;
  checkAllSegmentos = false;
  checkAllGrupos = false;
  vexItem=null;
  detalhes = [];
  saldoRomaneio: any;

  plantas = [
    {
      id: '1', value: 'Filial Origem 1', selected: false, notas: 0, entregas: 0, pesoBruto: 0,
      frete: 0, metragemCubica: 0, valorNota: 0, volumes: 0
    }
  ];
  filiais_origem = [
    {
      id: '1', value: 'Filial Origem 1', selected: false, notas: 0, entregas: 0, pesoBruto: 0,
      frete: 0, metragemCubica: 0, valorNota: 0, volumes: 0
    }
  ]
  filiais_destino = [
    {
      id: '1', value: 'Filial Destino 1', selected: false, notas: 0, entregas: 0, pesoBruto: 0,
      frete: 0, metragemCubica: 0, valorNota: 0, volumes: 0
    }
  ]
  canais = [
    {
      id: '1', value: 'Canal 1', selected: false, notas: 0, entregas: 0, pesoBruto: 0,
      frete: 0, metragemCubica: 0, valorNota: 0, volumes: 0
    }
  ]
  segmentos = [
    {
      id: '1', value: 'Segmento 1', selected: false, notas: 0, entregas: 0, pesoBruto: 0,
      frete: 0, metragemCubica: 0, valorNota: 0, volumes: 0
    }
  ]
  agrupamento_list = [
    {
      id: '1', value: 'Grupo 1', selected: false, notas: 0, entregas: 0, pesoBruto: 0,
      frete: 0, metragemCubica: 0, valorNota: 0, volumes: 0
    }
  ]

  exibicao_list = [
    { id: '1', value: 'Exibir por 1', selected: false },
    { id: '2', value: 'Exibir por 2', selected: false },
  ]

  ngOnInit(): void {
    EventEmitterService.get('saldoRomaneio').subscribe(px => {
      this.saldoRomaneio=px;
    });

    this._service.ListStatusSistema().subscribe(p => {
      let f = p.filter(o=>{return o.operacao=='ROTEIRIZACAO'});
      this.listStatus = f;
    })
    this.LoadSelects(1, false);
  }

  SelecionChange(dropid, preservePanel) {
    this.saldoRomaneio = null;
    if (dropid == 'status') {
      this.selection = 2;
    }
    else if (dropid == 'planta') {
      this.selection = 3;
    }
    else if (dropid == 'filial_origem') {
      if (this.filiais_origem.filter(px => {
        return px.selected == true;
      }).length > 0) {
        this.selection = 4;
      }
      else {
        this.selection = 3; //back position
        return;
      }
    }
    else if (dropid == 'filial_destino') {
      if (this.filiais_destino.filter(px => {
        return px.selected == true;
      }).length > 0) {
        this.selection = 5;
      }
      else {
        this.selection = 4; //back position
        return;
      }
    }
    else if (dropid == 'canal') {
      if (this.canais.filter(px => {
        return px.selected == true;
      }).length > 0) {
        this.selection = 6;
      }
      else {
        this.selection = 5; //back position
        return;
      }
    }
    else if (dropid == 'segmento') {
      if (this.segmentos.filter(px => {
        return px.selected == true;
      }).length > 0) {
        this.selection = 7;
      }
      else {
        this.selection = 6; //back position
        return;
      }
    }
    else if (dropid == 'agrupamento') {
      this.selection = 8;
    }
    else if (dropid == 'agrupamento_list') {
      if (this.agrupamento_list.filter(px => {
        return px.selected == true;
      }).length > 0) {
        this.selection = 9;
      }
      else {
        this.selection = 8; //back position
        return;
      }
    }
    else if (dropid == 'exibicao') {
      this.selection = 9;
    }

    this.LoadSelects(this.selection, preservePanel);
  }

  public LoadSelects(clearFrom, preservePanel) {

    if (clearFrom == 1) //inicial: status
    {
      this.detalhes = [];
      this.Passtrought('status');
    }
    if (clearFrom == 2) //limpa a partir de planta, vem de status
    {

      if (this.status!='10') {
        this.selection=1;
        this.plantas=[];
        return;
      }

      let send = this.GetFilterRaw();
      this._service.ListPlanta(send).subscribe(items => {
        let vex=[];
        try {
          vex=items.filter(p=>{
            return p.plantaId==15;
          });
          if (vex.length>0)
            {
              this.vexItem=vex[0];
            }
        }
        catch(e)
        {}

        this.plantas = [];
        items.forEach(el => {
          this.plantas.push({
            id: el.plantaId, value: el.planta, selected: false, notas: el.notas, entregas: el.entregas, pesoBruto: el.pesoBruto,
            frete: el.frete, metragemCubica: el.metragemCubica, valorNota: el.valorNota, volumes: el.volumes
          });
        })

        this.detalhes = [];
        this.filiais_origem = [];
        this.filiais_destino = [];
        this.canais = [];
        this.segmentos = [];
        this.agrupamento_list = [];

        this.checkAllOrigem = false;
        this.checkAllDestino = false;
        this.checkAllCanais = false;
        this.checkAllSegmentos = false;
        this.checkAllGrupos = false;
        this.agrupamento = "2";
        this.exibicao = "LastMile";

        //init value
        if (this.plantas.length==1)
          this.Passtrought('planta');
        else if (this.plantas.length>1) {
            //  var el={id: '0', value: 'Selecione uma planta...', selected: false, notas: 0, entregas: 0, pesoBruto: 0,
            //       frete: 0, metragemCubica: 0, valorNota: 0, volumes: 0}
            //   this.plantas.splice(0,0,el);
            this.planta='0';      
            this.plantaName='Selecione uma planta...';      
         }       
      });

      // if (this.plantas.length > 0) {
      //   this.planta = this.plantas[0].id;
      //   this.plantaName = this.plantas[0].value;          
      // }
    }

    

    else if (clearFrom == 3) //limpa a partir de filial origem, vem de planta
    {
      var send = this.GetFilterRaw();
      this._service.ListFilialOrigem(send).subscribe(items => {
        this.filiais_origem = [];
        items.forEach(el => {
          this.filiais_origem.push({
            id: el.filialAtualId, value: el.filialOrigem, notas: el.notas, entregas: el.entregas, pesoBruto: el.pesoBruto, selected: false,
            frete: el.frete, metragemCubica: el.metragemCubica, valorNota: el.valorNota, volumes: el.volumes
          });
        })

        this.detalhes = [];
        this.filiais_destino = [];
        this.canais = [];
        this.segmentos = [];
        this.agrupamento_list = [];

        this.checkAllOrigem = false;
        this.checkAllDestino = false;
        this.checkAllCanais = false;
        this.checkAllSegmentos = false;
        this.checkAllGrupos = false;
        this.agrupamento = "2";
        this.exibicao = "LastMile";
        this.Passtrought("filial_origem");
      });

    }
    else if (clearFrom == 4) //limpa a partir de filial destino, vem de filial origem
    {

      var send = this.GetFilterRaw();
      this._service.ListFilialDestino(send).subscribe(items => {
        this.filiais_destino = [];
        items.forEach(el => {
          this.filiais_destino.push({
            id: el.filialDestinoId, value: el.filialDestino, notas: el.notas, entregas: el.entregas, pesoBruto: el.pesoBruto, selected: false,
            frete: el.frete, metragemCubica: el.metragemCubica, valorNota: el.valorNota, volumes: el.volumes
          });
        })

        this.detalhes = [];
        this.canais = [];
        this.segmentos = [];
        this.agrupamento_list = [];


        this.checkAllDestino = false;
        this.checkAllCanais = false;
        this.checkAllSegmentos = false;
        this.checkAllGrupos = false;
        this.agrupamento = "2";
        this.exibicao = "LastMile";
        this.Passtrought("filial_destino");
      });


    }
    else if (clearFrom == 5) //limpa a partir de canal, vem de filial destino
    {
      //if (this.filiais_destino.filter(p=>p.selected==true).length==0) return;
      var send = this.GetFilterRaw();
      this._service.ListCanal(send).subscribe(items => {
        
        this.canais = [];
        if (!items) return;
        items.forEach(el => {
          this.canais.push({
            id: el.canalId, value: el.canal, notas: el.notas, entregas: el.entregas, pesoBruto: el.pesoBruto, selected: false,
            frete: el.frete, metragemCubica: el.metragemCubica, valorNota: el.valorNota, volumes: el.volumes
          });
        })

        this.detalhes = [];
        this.segmentos = [];
        this.agrupamento_list = [];

        this.checkAllCanais = false;
        this.checkAllSegmentos = false;
        this.checkAllGrupos = false;
        this.agrupamento = "2";
        this.exibicao = "LastMile";
        this.Passtrought("canal");
      });


    }
    else if (clearFrom == 6) //limpa a partir de segmento, vem de canal
    {

      var send = this.GetFilterRaw();
      if (this.canais.filter(p => { return p.selected == true }).length == 0) return;
      this._service.ListSegmento(send).subscribe(items => {
        this.segmentos = [];
        if (items && items.length > 0) {
          items.forEach(el => {
            this.segmentos.push({
              id: el.segmentoId, value: el.segmento, notas: el.notas, entregas: el.entregas, pesoBruto: el.pesoBruto, selected: false,
              frete: el.frete, metragemCubica: el.metragemCubica, valorNota: el.valorNota, volumes: el.volumes
            });
          })
          this.detalhes = [];
          this.agrupamento_list = [];
          this.checkAllSegmentos = false;
          this.checkAllGrupos = false;
          this.agrupamento = "2";
          this.exibicao = "LastMile";
          this.Passtrought("segmento");
        }
      });

    }
    else if (clearFrom == 7) //limpa a partir de agrupamento, vem de segmeno
    {
      this.detalhes = [];
      this.agrupamento = "2";
      this.checkAllGrupos = false;
      this.exibicao = "LastMile";
      this.Passtrought('agrupamento');
    }
    else if (clearFrom == 8) //limpa a partir de agrpamento_list, vem de agrupamento
    {
      //todo>> Veriicar o tipo de agrupamento: cliente, remetente, destinatario
      //aqui destinatario só pra seguir a sequencia da lista.      
      this.detalhes = [];
      this.agrupamento_list = [];
      this.checkAllGrupos = false;
      this.exibicao = "LastMile";
      if (this.agrupamento == "3") {
        let send = this.GetFilterRaw();
        if (this.segmentos.filter(seg => { return seg.selected == true }).length == 0) return;
        this._service.ListDestinatario(send).subscribe(items => {
          this.agrupamento_list = [];
          items.forEach(el => {

            this.agrupamento_list.push({
              id: el.id, value: el.destinatario, notas: el.notas, entregas: el.entregas, pesoBruto: el.pesoBruto, selected: false,
              frete: el.frete, metragemCubica: el.metragemCubica, valorNota: el.valorNota, volumes: el.volumes
            });
          })

          //this.Passtrought('agrupamento_list');
          //ainda não faz nada pois se marcar tudo automaticamente
          //vai fechar o left tab
        });
      }
      if (this.agrupamento == "2") {
        let send = this.GetFilterRaw();
        this._service.ListRemetente(send).subscribe(items => {
          this.agrupamento_list = [];
          items.forEach(el => {
            this.agrupamento_list.push({
              id: el.id, value: el.remetente, notas: el.notas, entregas: el.entregas, pesoBruto: el.pesoBruto, selected: false,
              frete: el.frete, metragemCubica: el.metragemCubica, valorNota: el.valorNota, volumes: el.volumes
            });
          })
          let t = document.getElementById('exibicaoTarget');
          //this.Passtrought('agrupamento_list');
          //ainda não faz nada pois se marcar tudo automaticamente
          //vai fechar o left tab
        });
      }
    }
    else if (clearFrom == 9) //limpa a partir de exibicao, vem de agrupamento_list
    {
      let send = this.GetFilterRaw();
      this.detalhes = [];
      if (this.exibicao != 'documentos') {
        this._serviceDetalhes.GetDetalhes(this.exibicao, send).subscribe(p => {
          this.detalhes = p;
          if (preservePanel == false) {
            this.ScrollElement();
            this.TogglePanel();
          }
        })
      }
      else {
        this._serviceDoc.ForPrincipal(send).subscribe(px => {
          this.detalhes = px;
          if (preservePanel == false) {
            this.ScrollElement();
            this.TogglePanel();
          }
        })
      }
    }
  }

  GetFilterRaw() {
    let _filiaisAtuais = '';
    let _filiaisDestino = '';
    let _canais = '';
    let _pessoasIds = '';
    let _segmentos = '';
    let _filiais_atuais = this.filiais_origem.filter(p => {
      return p.selected == true;
    });
    _filiais_atuais.forEach(ff => {
      _filiaisAtuais += ff.id + ",";
    })
    if (_filiaisAtuais != '') _filiaisAtuais = _filiaisAtuais.slice(0, -1);
    let _filiais_destino = this.filiais_destino.filter(p => {
      return p.selected == true;
    });
    _filiais_destino.forEach(ff => {
      _filiaisDestino += ff.id + ",";
    })
    if (_filiaisDestino != '') _filiaisDestino = _filiaisDestino.slice(0, -1);

    let _canais_list = this.canais.filter(p => {
      return p.selected == true;
    });
    _canais_list.forEach(ff => {
      _canais += ff.id + ",";
    })
    if (_canais != '') _canais = _canais.slice(0, -1);

    let _pessoas_list = this.agrupamento_list.filter(p => {
      return p.selected == true;
    });
    _pessoas_list.forEach(ff => {
      _pessoasIds += "'" + ff.id.toString() + "'" + ",";
    })
    if (_pessoasIds != '') _pessoasIds = _pessoasIds.slice(0, -1);

    let _segmentos_list = this.segmentos.filter(p => {
      return p.selected == true;
    });
    _segmentos_list.forEach(ff => {
      _segmentos += ff.id + ",";
    })
    if (_segmentos != '') _segmentos = _segmentos.slice(0, -1);



    let send = {
      plantaId: this.planta,
      filiaisAtuais: _filiaisAtuais,
      filiaisDestino: _filiaisDestino,
      canais: _canais,
      pessoasIds: _pessoasIds,
      pessoasIds2: _pessoasIds,
      agrupamento: this.agrupamento,
      status: this.status,
      segmentos: _segmentos
    }
    return send;
  }

  Passtrought(item) {
    if (item == 'planta') {

    }
    else if (item == 'filial_origem') {
      this.filiais_origem.map(p => {
        p.selected = true;
      })
      this.checkAllOrigem = true;
    }
    else if (item == 'filial_destino') {
      this.filiais_destino.map(p => {
        p.selected = true;
      })
      this.checkAllDestino = true;
    }
    else if (item == 'canal') {
      this.canais.map(p => {
        p.selected = true;
      })
      this.checkAllCanais = true;
    }
    else if (item == 'segmento') {
      this.segmentos.map(p => {
        p.selected = true;
      })
      this.checkAllSegmentos = true;
    }

    this.SelecionChange(item, false);
  }

  SelectAllItems(gridid) {
    if (gridid == 'filial_origem') {
      if (this.filiais_origem.length == 0) return;
      this.filiais_origem.map(p => {
        p.selected = this.checkAllOrigem;
      })
    }
    if (gridid == 'filial_destino') {
      if (this.filiais_destino.length == 0) return;
      this.filiais_destino.map(p => {
        p.selected = this.checkAllDestino;
      })
    }
    if (gridid == 'canal') {
      if (this.canais.length == 0) return;
      this.canais.map(p => {
        p.selected = this.checkAllCanais;
      })
    }
    if (gridid == 'segmento') {
      if (this.segmentos.length == 0) return;
      this.segmentos.map(p => {
        p.selected = this.checkAllSegmentos;
      })
    }
    if (gridid == 'agrupamento_list') {
      if (this.agrupamento_list.length == 0) return;
      this.agrupamento_list.map(p => {
        p.selected = this.checkAllGrupos;
      })
    }
    this.SelecionChange(gridid, false);
  }

  ScrollElement() {
    setTimeout(() => {
      // let t = document.getElementById('exibicaoTarget');
      // t.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });      
      $(function () {
        $('html').scrollTop(0);
      });
    }, 250);
  }
  NumberFmt(d) {
    return formatNumber(d, this.locale,
      '0.1-2');
  }

  testeLink() {
    alert(123);
  }

  dropvisible = false;
  ShowDropdown() {
    if (this.dropvisible == false) {
      $('.dropdown-planta').css('visibility', 'visible !important');
      $('.dropdown-planta').toggleClass('force-visibility', '');

      this.dropvisible = true;
    }
    else {
      $('.dropdown-planta').css('visibility', 'hidden');
      $('.dropdown-planta').toggleClass('force-visibility', '');
      this.dropvisible = false;
    }
  }

  SelecionouDoc() {    
    this._changer.detectChanges();

    let filtro = [];
    let f = this.doclist.data.filter(px => {
      return px.selected == true;
    });

    if (f.length > 0) {
      f.map(a => {
        filtro.push(a);
      })
    }
    let str = "";
    let _docs=[];
    filtro.forEach(p=>{
      str+= "'" + p.documentoIdB.toString() + "',";
      _docs.push(p.documentoIdB);
    });  
      
    if (str != '') str = str.slice(0, -1);
    if (str != ''){
      let vr={
        docs:str
      }            
      this.roteirizacaoService.RomaneioSaldo(vr).subscribe(px=>{  
        let saldo={
          saldoRomaneio: px,
          documentos: _docs,
          romaneio:null,
          edicao:false
        }
        EventEmitterService.get('saldoRomaneio').emit(saldo);  
      });    
      EventEmitterService.get('rightpanel').emit(null);        
    }
    else {
      EventEmitterService.get('saldoRomaneio').emit(null);  
    }
      
  }


  SelectPlanta(ev) {    
    
    this.plantaName = ev.value;
    this.ShowDropdown();
    this.planta = ev.id;
    if (ev.id=='0')
      {
        this.detalhes = [];
        this.filiais_origem = [];
        this.filiais_destino = [];
        this.canais = [];
        this.segmentos = [];
        this.agrupamento_list = [];

        this.checkAllOrigem = false;
        this.checkAllDestino = false;
        this.checkAllCanais = false;
        this.checkAllSegmentos = false;
        this.checkAllGrupos = false;
        this.agrupamento = "1";
        this.exibicao = "LastMile";
        this.selection=2;
        return;
      }         
    this.SelecionChange('planta', false);
  }

  RecueWord(d) {
    let limit = d.slice(0, 33);
    return limit + "...";
  }
  panelopen = false;
  public TogglePanel() {
    this.panelopen = !this.panelopen;
    $('#LeftSelector').toggleClass('close', '');
  }

  Reset()
  {
    this._changer.detectChanges();
    if (this.exibicao=='LastMile')
    {
        this.lastMileGrid.Reset();
    }
    else if (this.exibicao=='BaseCep5' || this.exibicao=='BaseCep4' || this.exibicao=='BaseCep3' || this.exibicao=='BaseCep2')
    {
       this.baseCepGrid.Reset();
    }
    else  if (this.exibicao=='Destinatario')
    {
        this.destinatarioGrid.Reset();
    }
    else  if (this.exibicao=='FilialDestino')
    {
        this.filialDestinoGrid.Reset();
    }
    else  if (this.exibicao=='UFMunicipio')
    {
        this.ufMunicipioGrid.Reset();
    }
    else  if (this.exibicao=='documentos')
    {
        this.documentoGeralGrid.Reset();
    }
  }

  UsetDestinatariosForAll(id){
    
    var t; 
    if (this.exibicao=='LastMile')
    {
        t = this.lastMileGrid as IRoteirizacaoDetalhe;
    }
    else if (this.exibicao=='BaseCep5' || this.exibicao=='BaseCep4' || this.exibicao=='BaseCep3' || this.exibicao=='BaseCep2')
    {
      t=this.baseCepGrid as IRoteirizacaoDetalhe;       
    }
    else  if (this.exibicao=='Destinatario')
    {
      t=this.destinatarioGrid as IRoteirizacaoDetalhe;        
    }
    else  if (this.exibicao=='FilialDestino')
    {
      t=this.filialDestinoGrid as IRoteirizacaoDetalhe;        
    }
    else  if (this.exibicao=='UFMunicipio')
    {
      t=this.ufMunicipioGrid as IRoteirizacaoDetalhe;        
    }
    else  if (this.exibicao=='documentos')
    {
      t=this.documentoGeralGrid as IRoteirizacaoDetalhe;        
    }

    t.UnsetDestinatarios(id);
  }

}