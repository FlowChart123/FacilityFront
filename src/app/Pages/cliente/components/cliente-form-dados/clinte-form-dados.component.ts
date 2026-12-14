import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { ClienteTntService } from 'src/app/Business/DataServices/ClienteTntService';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { FormBaseComponent } from 'src/app/Components/form-base/form-base.component';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-cliente-form-dados',
  templateUrl: './cliente-form-dados.component.html',
  styleUrls: ['./cliente-form-dados.component.sass'],
  providers: [GenericListService, ClienteTntService, FilialService, CanalService]
})
export class ClienteFormDadosComponent extends FormBaseComponent implements OnInit {

  submitted = false;
  form: FormGroup;

  @Output() OnCancel = new EventEmitter<any>();
  @Output() OnSave = new EventEmitter<any>();
  @Output() OnFormDataLoad=new EventEmitter<any>();
  @ViewChild("dropdownCondicaoFaturamento") dropdownCondicaoFaturamento: SeletorDropdownComponent;
  @ViewChild("dropdownFilialFaturamento") dropdownFilialFaturamento: SeletorDropdownComponent;
  @ViewChild("dropdownCfopCte") dropdownCfopCte: SeletorDropdownComponent;
  @ViewChild("dropdownClienteCodigo") dropdownClienteCodigo: SeletorDropdownComponent;
  @ViewChild("dropdownCanal") dropdownCanal: SeletorDropdownComponent;
  @ViewChildren("dropIntegracoes") dropIntegracoes: QueryList<SeletorDropdownComponent>;

  @ViewChild("dropdownClienteCodigoDePara") dropdownClienteCodigoDePara: SeletorDropdownComponent;
  @ViewChild("dropdownOcorrenciaId") dropdownOcorrenciaId: SeletorDropdownComponent;

  @ViewChild('formcliente') formcliente: NgForm;
  model: any;



  buildForm() {


    let _dataAtivacao = this.model && this.model.clienteWm && this.model.clienteWm.dataAtivacao ?
      formatDate(this.model && this.model.clienteWm && this.model.clienteWm.dataAtivacao, 'yyyy-MM-dd', 'en') : null;

    let _dataCancelamento = this.model && this.model.clienteWm && this.model.clienteWm.dataCancelamento ?
      formatDate(this.model && this.model.clienteWm && this.model.clienteWm.dataCancelamento, 'yyyy-MM-dd', 'en') : null;


    this.form = this.fb.group
      (
        {
          id: [this.model.id, []],
          pessoaId: [this.model.pessoaId, []],
          tenantId: [this.model.tenantId, []],
          condicaoFaturamentoId: [this.model.condicaoFaturamentoId, []],
          faturamentoFilialId: [this.model.faturamentoFilialId, []],
          cfopCteId: [this.model.cfopCteId, []],
          canalId: [this.model.canalId, []],
          clienteCodigoId: [this.model.clienteCodigoId, []],
          prazoPagamento: [this.model.prazoPagamento, []],
          inicioContagemPrazo: [this.model.inicioContagemPrazo, []],
          diaPagamentoSemana: [this.model.diaPagamentoSemana, []],
          diaPagamentoMes: [this.model.diaPagamentoMes, []],

          //CAMPOS ADICIONAIS
          appRouteAssinaturaDigital: [this.model.appRouteAssinaturaDigital, []],
          appRouteCanhotoAssinado: [this.model.appRouteCanhotoAssinado, []],
          appRouteCpf: [this.model.appRouteCpf, []],
          appRouteFuncao: [this.model.appRouteFuncao, []],
          appRouteNomeRecebedor: [this.model.appRouteNomeRecebedor, []],
          appRouteParentesco: [this.model.appRouteParentesco, []],
          appRouteRaioOcorrencia: [this.model.appRouteRaioOcorrencia, []],
          appRouteRg: [this.model.appRouteRg, []],
          appRouteSenha: [this.model.appRouteSenha, []],

          //WMS
          dataAtivacao: [_dataAtivacao, []],
          dataCancelamento: [_dataCancelamento, []],        

        });

  }

  Load(pessoaId, tenantID) {
    this.principalService.Load(pessoaId, tenantID).subscribe(px => {
      this.model = px;
      this.OnFormDataLoad.emit(px);
      console.log('Dados co cliente tnt', px);
      this.buildForm();
      this.LoadSelects();
    })
  }


  Insert(tenantID) {
    // let obj =  {
    //   id: null,
    //   pessoaId: null,
    //   tenantId: null,
    //   condicaoFaturamentoId: '',
    //   faturamentoFilialId: '',
    //   cfopCteId: '',
    //   canalId: '',
    //   clienteCodigoId: '',
    //   prazoPagamento: '',
    //   inicioContagemPrazo: '',
    //   diaPagamentoSemana: '',
    //   diaPagamentoMes: '',
    // }
    // this.model=obj;
    // this.buildForm();
    // this.LoadSelects();

    this.model = {
      id: this.Guid.NewGuid(),
      pessoaId: this.Guid.NewGuid(),
      tenantId: tenantID,
      condicaoFaturamentoId: '',
      faturamentoFilialId: '',
      cfopCteId: '',
      canalId: '',
      clienteCodigoId: '',
      prazoPagamento: '',
      inicioContagemPrazo: '',
      diaPagamentoSemana: '',
      diaPagamentoMes: '',
    };

    this.buildForm();
    this.LoadSelects();
  }



  GetFormValue() {
    let vr = this.formcliente.value;
    //inserir informações extras dos dropdowns

    let _integracoes=[];
    this.dropIntegracoes.map(x=>{
      if (x.GetValue())      
        _integracoes.push(x.GetValue().id)
    });
    vr.integracoes=_integracoes;
    return vr;
  }

  constructor(private fb: FormBuilder,
    private serviceGen: GenericListService,
    private principalService: ClienteTntService,
    private filialService: FilialService,
    private canalService: CanalService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
  ) {
    super();
  }

  ngOnInit(): void {


  }


  // onSubmit() {
  //   this.submitted = true;
  //   if (this.form.invalid) return;
  //   var vr = this.form.value;

  //   this.principalService.InsertOrUpdate(vr).subscribe(p => {
  //     this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
  //   });
  // }

  Cancel() {
    this.submitted = false;
    this.form.reset();
    this.form.setErrors(null);
  }

  ChangeDropdown(qual, evento) {
    if (qual == 'CondicaoFaturamento') {
      this.form.controls["condicaoFaturamentoId"].setValue(evento.id);
    }
    else if (qual == 'FilialFaturamento') {
      this.form.controls["faturamentoFilialId"].setValue(evento.id);
    }
    else if (qual == 'CodigoCliente') {
      this.form.controls["clienteCodigoId"].setValue(evento.id);
    }
    else if (qual == 'cfopcte') {
      this.form.controls["cfopCteId"].setValue(evento.id);
    }
    else if (qual == 'canal') {
      this.form.controls["canalId"].setValue(evento.id);
    }

  }

  itemsIntegracao=[];
  LoadSelects() {

    this.filialService.List().subscribe(px => {
      let tenantId = localStorage.getItem('tenant-selecionada');
      let f = px.filter(pp => {
        return pp.empresa.tenantId == tenantId;
      })

      let tmp = [];
      f.map(e => {
        tmp.push({ id: e.id, caption: e.nome });
      });
      this.dropdownFilialFaturamento.SetItems(tmp);
      if (this.model.faturamentoFilialId) {
        this.dropdownFilialFaturamento.SetValue(this.model.faturamentoFilialId);
      }
    });

    this.serviceGen.ListClienteCodigo().subscribe(px => {
      let tmp = [];
      px.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });

      this.dropdownClienteCodigo.SetItems(tmp);
      if (this.model.clienteCodigoId) {
        this.dropdownClienteCodigo.SetValue(this.model.clienteCodigoId);
      }


      //e tb no De..Para
      this.dropdownClienteCodigoDePara.SetItems(tmp);
    })

    this.serviceGen.ListCfopCte().subscribe(px => {
      let tmp = [];
      px.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });
      this.dropdownCfopCte.SetItems(tmp);
      if (this.model.cfopCteId) {
        this.dropdownCfopCte.SetValue(this.model.cfopCteId);
      }
    })

    this.serviceGen.ListCondicaoFaturamento().subscribe(px => {
      let tmp = [];
      px.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });
      this.dropdownCondicaoFaturamento.SetItems(tmp);
      if (this.model.condicaoFaturamentoId) {
        this.dropdownCondicaoFaturamento.SetValue(this.model.condicaoFaturamentoId);
      }
    })
    this.canalService.List().subscribe(px => {
      let tmp = [];
      px.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });
      this.dropdownCanal.SetItems(tmp);
      if (this.model.canalId) {
        this.dropdownCanal.SetValue(this.model.canalId);
      }
    });


    this.serviceGen.ListIntegracao().subscribe(px => {
      let tmp = [];
      px.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });

      this.itemsIntegracao=tmp;
      //em todos os elementos de integracao adicionar a lista
      setTimeout(() => {
        this.dropIntegracoes.map(pxx => {
          pxx.SetItems(tmp);
        });

        //setar os valores para cada dropdown
        if (this.model.clienteIntegracaos) {
          this.model.clienteIntegracaos.map(cli=>{
            this.dropIntegracoes.map(pxx => {
              pxx.SetValue(cli.integracaoId)
            });
          })          
        }
        
      }, 1000);

      
    });

    this.serviceGen.ListOcorrencia().subscribe(px => {
      let tmp = [];
      px.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });
      this.dropdownOcorrenciaId.SetItems(tmp);
      // if (this.model.canalId) {
      //   this.dropdownCanal.SetValue(this.model.canalId);
      // }
    });

  }

  getIntegracoes() {
    if (this.model && this.model.clienteIntegracaos) {
      return this.model.clienteIntegracaos;
    }
    else {
      return null;
    }
  }

  newIdInt=0;
  TryNewIntegration()
  {
    this.newIdInt++;
    this.model.clienteIntegracaos.push({
      clienteId:null,
      integracaoId:null,
      id: this.newIdInt
    })

    this.changer.detectChanges();
    let lasti=null;
    this.dropIntegracoes.map(p=>{
      lasti=p;
    })
    lasti.SetItems(this.itemsIntegracao);    
  }

  RemoveIntegration(el)
  {

    const index = this.model.clienteIntegracaos.findIndex(x => x.id === el.id);
    this.model.clienteIntegracaos.splice(index,1);
    
  }

  
}

