import { AfterViewInit, Component, OnInit, Output, ViewChild, EventEmitter, ChangeDetectorRef, ViewChildren, QueryList, Input } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FaturamentoService } from 'src/app/Business/DataServices/FaturamentoService';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { FaturamentoParcelaasAuxComponent } from '../faturamento-parcelaas-aux/faturamento-parcelaas-aux.component';


@Component({
  selector: 'app-faturamento-parcelaas',
  templateUrl: './faturamento-parcelaas.component.html',
  styleUrls: ['./faturamento-parcelaas.component.sass']
})
export class FaturamentoParcelaasComponent implements OnInit, AfterViewInit {
  @ViewChild("dropdownBancos") dropdownBancos: SeletorDropdownComponent;
  @ViewChildren(FaturamentoParcelaasAuxComponent) parcelas!: QueryList<FaturamentoParcelaasAuxComponent>;

  @Output() OnInit = new EventEmitter<any>();
  @Input() total_documentos = 0;

  constructor(private fb: FormBuilder,
    private changes: ChangeDetectorRef,
    private service: FaturamentoService,
    private genericList: GenericListService
  ) { }

  ngAfterViewInit(): void {

  }

  _model = null;
  @Input() set model(vr) {
    this._model = vr;
    this.createForm();
  }
  get model(): any {
    return this._model;
  }

  form: FormGroup;
  data = [];
  bancos = [];
  parcelamentoIntervaloDias=30;
  parcelamentoDiasPagto=[2,4];

  createForm() {
    this.form = this.fb.group
      (
        {
          id: null,
          agencia: [''],
          digito: '',
          conta: '',
          saldo: 0
        },
      )
    setTimeout(() => {
      this.loadSelects();
    }, 500);

  }

  f(id) {
    return this.form.controls[id].value;
  }

  ChangeDrodown(qual, obj) {
    this.form.controls['agencia'].setValue(obj.agencia);
    this.form.controls['digito'].setValue(obj.digito);
    this.form.controls['conta'].setValue(obj.conta);
    this.form.controls['saldo'].setValue(obj.saldo);
    this.model.saldo = obj.saldo;
  }

  loadSelects() {
    this.genericList.GetListBancos().subscribe(px => {
      this.bancos = [];
      px.map(p => {
        this.bancos.push({ id: p.id, caption: p.descricao, agencia: p.agencia, conta: p.conta, digito: p.digito, saldo: p.saldo });
      })
      this.dropdownBancos.SetItems(this.bancos);
      this.dropdownBancos.SetValue(this.bancos[0].id);
      this.ChangeDrodown('banco', this.bancos[0]);
    })

  }

  ngOnInit(): void {


  }

  //se o tituloid for nulo é novo registro
  loadParcelas(tituloId) {
    if (tituloId == null) {
      this.data = [];
      this.AddParcela();      
    }
    else {

      this.service.LoadParcelas(tituloId).subscribe(px => {
        if (px == null || px.length == 0) {
          this.data = [];
          this.AddParcela();
        }
        else {
          this.data = px;
        }
      })

    }
  }

   diaNumero(data) {      
      const dataObj = data ? new Date(data) : new Date();          
      return dataObj.getDay()+1;
  }


  GetNewModel() {
    let lastDate=null;
    if (this.data.length>=1){
      lastDate=new Date(this.data[this.data.length-1].vencimento.toString());      
      lastDate.setDate(lastDate.getDate() + this.parcelamentoIntervaloDias);
      
    }
    else{
      lastDate=new Date();
      lastDate.setDate(lastDate.getDate() + this.parcelamentoIntervaloDias);
    }

    // let diad=this.diaNumero(lastDate);
    // if (diad==6 || diad==7)
    // {
    //   let achou=false;
    //   let ind=-1;
    //   while (achou==false)
    //   {
    //       ind++;
    //       for (let a =ind; a<this.parcelamentoDiasPagto.length-1; a++)
    //       {
    //           lastDate.setDate(lastDate.getDate() + 1);
    //           let n = this.diaNumero(lastDate);
    //           if ()
    //       }
          
    //   }
    // }
  
    let tmp = {
      id: null,
      descricao: '',
      vencimento: lastDate,
      valorParcela: 0,
      atrasoMulta: 0,
      atrasoDiario: 0,
      desconto: 0,
      acrescimo: 0,
      tituloStatusId: 0
    }
    return tmp;
  }


  Recalc() {
    let qtd = this.data.length
    let portion = (this.total_documentos / qtd).toFixed(2);
    this.parcelas.map(px => {
      px.form.controls["valorPArcela"].setValue(portion);
    })
  }

  AddParcela() {
    this.data.push(this.GetNewModel());    
    setTimeout(() => {
      this.Recalc();
    }, 1000);
  }

  RemoveParcela(index) {
    this.data.splice(index, 1);
    setTimeout(() => {
      this.Recalc();
    }, 1000);

  }
}
