import { formatDate } from '@angular/common';
import { AfterViewInit, Component, OnInit, Output, ViewChild, EventEmitter, Input, TemplateRef, QueryList, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-faturamento-parcelas-aux',
  templateUrl: './faturamento-parcelaas-aux.component.html',
  styleUrls: ['./faturamento-parcelaas-aux.component.sass']
})
export class FaturamentoParcelaasAuxComponent implements OnInit, AfterViewInit {
  @ViewChild("dropdownBancos") dropdownBancos: SeletorDropdownComponent;
  @ViewChild("dropdownStatus") dropdownStatus: SeletorDropdownComponent;

  @Output() OnInit = new EventEmitter<any>();
  @Output() OnAdd = new EventEmitter<any>();
  @Output() OnRemove = new EventEmitter<any>();

  @Input() isLast = false;
  @Input() qtd = 0;

  constructor(private fb: FormBuilder,
    private genericList: GenericListService
  ) { }

  ngAfterViewInit(): void {

  }
  _model = null;

  @Input() set model(vr) {
    this._model = vr;
    if (this.model != null) {
      this.createForm();
    }
  }
  get model(): any {
    return this._model;
  }
  form: FormGroup;

  getForm(){
    return this.form.value;
  }

  createForm() {       
    this.form = this.fb.group
      (
        {
          id: [this.model.id ? this.model.id : null],          
          vencimento: [formatDate(this.model.vencimento, 'yyyy-MM-dd', 'en')],
          valorPArcela: [this.model.valorParcela,[Validators.required]],
          atrasoMulta: [this.model.atrasoMulta],
          atrasoDiario: [this.model.atrasoDiario],
          desconto: [this.model.desconto],
          tituloStatusId: [this.model.tituloStatusId],
          acrescimo: [this.model.acrescimo],
        },
      )
    setTimeout(() => {
      this.loadSelects();
    }, 500);

  }

  ChangeDrodown(qual, obj) {
    if (qual=='status')
    {
      this.form.controls['tituloStatusId'].setValue(obj.id);
    }
    //this.form.controls['agencia'].setValue(obj.agencia);
    //this.form.controls['digito'].setValue(obj.digito);
    //this.form.controls['conta'].setValue(obj.conta);
  }

  loadSelects() {
    this.genericList.GetTituloStatus().subscribe(px => {
      let tmp = [];
      px.map(p => {
        tmp.push({ id: p.id, caption: p.descricao })
      })
      this.dropdownStatus.SetItems(tmp);
      if (this.model && this.model.tituloStatusId) {
        this.dropdownStatus.SetValue(this.model.tituloStatusId);
      }
      else{
        if (tmp.length>0) {
          this.dropdownStatus.SetValue(tmp[0].id);
          this.form.controls['tituloStatusId'].setValue(tmp[0].id);
        }
      }
    });

    // this.dropdownBancos.SetItems(this.bancos);
    // this.dropdownBancos.SetValue(1);
  }

  ngOnInit(): void {

  }




  AddParcela() {
    this.OnAdd.emit(null);
  }

  RemoveParcela(){
    this.OnRemove.emit(null);
  }
}
