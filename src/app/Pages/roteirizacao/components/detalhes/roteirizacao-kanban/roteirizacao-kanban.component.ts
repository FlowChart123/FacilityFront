import { AfterViewInit, Component, NgZone, OnInit, ViewChild } from '@angular/core';
import { RomaneioService } from 'src/app/Business/DataServices/RomaneioService';
import { KanbanCard } from 'src/app/Business/Models/KanbanCard';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { environment } from 'src/environments/environment';
import { ImpressoSeletorComponent } from '../impresso-seletor/impresso-seletor.component';
import { RomaneioDeleteConfirmModalComponent } from '../romaneio-delete-confirm-modal/romaneio-delete-confirm-modal';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
declare var InitKanban: Function;
declare var $: any;
declare var Column: any;
declare var board: any;
declare var Card: any;
declare var GetStructure: any;
declare var _urldomain: any;


@Component({
  selector: 'app-roteirizacao-kanban',
  templateUrl: './roteirizacao-kanban.component.html',
  styleUrls: ['./roteirizacao-kanban.component.sass'],
  providers: [RomaneioService]
})
export class RoteirizacaoKanbanComponent implements OnInit, AfterViewInit {

  @ViewChild("impressoSeletor") impressoSeletor: ImpressoSeletorComponent;
  @ViewChild("romaneioDeleteModal") romaneioDeleteModal: RomaneioDeleteConfirmModalComponent;

  public colunas = [];

  constructor(
    private ngZone: NgZone,
    private romaneioService: RomaneioService,
    private roteirizacaoService: RoteirizacaoService
  ) {

    EventEmitterService.get('statement').subscribe(p => {
      this.RefreshBoard();
    })

  }



  OpenSeletor() {
    this.impressoSeletor.open();
  }
  data = [
    {
      state: 'Em Processamento',
      idState: 1,
      cards: []
    },
  ];

  initialized = false;

  ngOnInit(): void {
    _urldomain = environment.domain;
    window['angularComponentReference'] = { component: this, zone: this.ngZone, changeKanban: (indexGrid, itemId) => this.ChangeKanban(indexGrid, itemId), };
    window['angularComponentReference2'] = { component: this, zone: this.ngZone, deleteCard: (el) => this.DeleteCard(el), };
    window['acrPrint'] = { component: this, zone: this.ngZone, printRomaneio: (d) => this.printRomaneio(d), };
    window['acrEdit'] = { component: this, zone: this.ngZone, editRomaneio: (d) => this.editRomaneio(d), };
  }


  idRomaneioImpressao = '';
  printRomaneio(d) {
    this.idRomaneioImpressao = d;
    this.impressoSeletor.open();
  }
  editRomaneio(d) {
    //pega os dados do romaneio e os documentos
    this.romaneioService.Load(d).subscribe(px => {
      //pegar o saldo do romaneio e inserir na tab
      let str = '';
       let _docs = [];
      px.romaneioDocumentos.forEach(p => {        
        str += "'" + p.documentoId.toString() + "',";
        _docs.push(p.documentoId);
      });

      if (str != '') str = str.slice(0, -1);     
      if (str.trim() != '') {
        let vr = {
          docs: str
        }

        this.roteirizacaoService.RomaneioSaldo(vr).subscribe(p => {          
          let saldo = {
            saldoRomaneio: p,
            documentos: _docs,
            edicao:true,
            romaneio: px
          };
          EventEmitterService.get('rightpanel').emit(1);
          EventEmitterService.get('saldoRomaneio').emit(saldo);
        });

      }
    });
  }


  OnSelectReport(q) {
    let ordem = q;
    let url = _urldomain + 'ImpressoRomaneio?id=' + this.idRomaneioImpressao + '&orderby=' + ordem;
    this.impressoSeletor.close();
    window.open(url, '_blank');
  }


  idToRemove = null;
  DeleteCard(el) {
    this.idToRemove = el;
    this.romaneioDeleteModal.open();

  }

  ChangeKanban(a, b) {
    if (a != 0) {
      this.romaneioService.UpdateKanban(a).subscribe(px => {
        // console.log('Kanban atualizado!');
      })
    }
    GetStructure();
  }

  Inicialize() {

    this.RefreshBoard();
    // if (this.initialized == false) {
    //   this.MountData();
    //   this.initialized = true;
    // }
    // else {      
    //   this.RefreshBoard();
    // }
  }

  RefreshBoard() {
    $('#wrapper-kanban').html('');
    setTimeout(() => {
      $('#wrapper-kanban').html('<div  id="board" class="board">' +
        '<div  class="column-container"></div>' +
        '</div>');
      this.MountData();
    }, 100);
  }


  GetCards(d): KanbanCard[] {
    let tmp = [];
    d.forEach(el => {      
      var _proprietario = el.romaneioCarga && el.romaneioCarga.veiculo && el.romaneioCarga.veiculo.veiculo && el.romaneioCarga.veiculo.veiculo.proprietario ? el.romaneioCarga.veiculo.veiculo.proprietario.nome : '---';
      let op = el.romaneioCarga && el.romaneioCarga.veiculo && el.romaneioCarga.veiculo.motorista ? el.romaneioCarga.veiculo.motorista.pessoa.nome : '-';
      tmp.push(
        {
          title: 'Id: ' + el.id,
          idCard: el.id,
          id: el.id,
          numero: el.numero,
          dataEmissao: el.dataEmissao,
          frete: el.romaneioCarga && el.romaneioCarga.frete ? el.romaneioCarga.frete : 'R$ 0,00',
          veiculoTipo: el.romaneioCarga && el.romaneioCarga.veiculoTipo ? el.romaneioCarga.veiculoTipo.nome : '',
          capacidadeKg: el.romaneioCarga && el.romaneioCarga.veiculoTipo ? el.romaneioCarga.veiculoTipo.capacidadeKg : '0',
          motorista: op,
          notas: el.romaneioDocumentos ? el.romaneioDocumentos.length : '---',
          pesoBruto: el.romaneioCarga ? el.romaneioCarga.pesoBruto : '0',
          paradas: el.romaneioCarga ? el.romaneioCarga.paradas : '',
          distanciaKm: el.romaneioCarga ? el.romaneioCarga.distanciaKm : '',
          transportador: _proprietario
        } as KanbanCard
      )
    });
    return tmp;
  }
  monting = false;



  MountData() {
    if (this.monting == true) return;
    this.monting = true;
    this.data = [];
    let filialId = localStorage.getItem('filial-selecionada');
    this.romaneioService.Kanban(filialId).subscribe(px => {
      px.map(d => {
        this.data.push({
          state: d.descricao,
          idState: d.id,
          cards: this.GetCards(d.romaneios)
        });
      })

      // this.romaneioService.List().subscribe(px => {
      //   //console.log(px);
      // })

      //criar view dos dados
      this.colunas = [];
      setTimeout(() => {
        InitKanban();
        this.data.forEach(px => {
          this.colunas.push(px);
          var col = new Column(px.state, px.idState);
          board.addColumn(col);

          px.cards.forEach(c => {
            var _c = new Card(c.title, c.idCard, c);
            col.addCard(_c);
          });
        })
        this.monting = false;
      }, 300);
    })

  }

  ExcluirRomaneio() {
    this.romaneioService.Delete(this.idToRemove).subscribe(p => {
      this.RefreshBoard();
    })
  }

  ngAfterViewInit(): void {

  }
}


// $('#wrapper-kanban').html('');
// setTimeout(() => {
//   $('#wrapper-kanban').html('<div id="board" class="board">' +
//     '<div class="column-container"></div>' +
//     '</div>');

//   InitKanban();

//   var terminadoCol = new Column('Terminado');
//   board.addColumn(terminadoCol);
//   var card3 = new Card('Romaneio 03');
//   var card4 = new Card('Romaneio 04');

//   terminadoCol.addCard(card3);
//   terminadoCol.addCard(card4);
// }, 300);