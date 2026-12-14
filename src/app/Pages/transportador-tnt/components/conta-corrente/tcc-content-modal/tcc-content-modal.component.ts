import { formatDate } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';

@Component({
  selector: 'app-tcc-content-modal',
  templateUrl: './tcc-content-modal.component.html',  
})
export class TccContentModalComponent implements OnInit {

  @Output() OnInitialize = new EventEmitter<any>();
  @ViewChild("dropLancamento") dropLancamento: SeletorDropdownComponent;
  form: FormGroup;
  model: any;
  edit = false;
  submitted = false;

  transportadorId=null;
  constructor(
    private fb: FormBuilder,
    private genericList: GenericListService,
    private changer: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.LoadSelects();
    this.getNewForm(0);    
  }

  SetData(d) {    
   this.transportadorId=d.transportadorId;    

    if (!d.id) {      
      this.getNewForm(d);
    }
    else {      
      this.model = d;
      this.model.data = formatDate(this.model.data, 'yyyy-MM-dd', 'en'),
        this.buildForm();
    }
  }

  getNewForm(obj) {    
    this.model = {
      id: null,
      contaCorrenteTipoLancamentoId: 0,
      descricao: '',
      data: formatDate(new Date(), 'yyyy-MM-dd', 'en'),
      valor: 0,      
      transportadorId: obj.transportadorId,
      transportadorContaId: obj.transportadorContaId
    };        

    this.buildForm();
  }

  buildForm() {    
    this.form = this.fb.group
      (
        {
          id: [this.model.id, []],
          transportadorContaId: this.model.transportadorContaId,
          transportadorId: this.model.transportadorId, 
          descricao: [this.model.descricao,[Validators.required]],
          contaCorrenteTipoLancamentoId: [this.model.contaCorrenteTipoLancamentoId, [Validators.required]],
          data: [this.model.data, [Validators.required]],
          valor: [this.model.valor, [Validators.required]],
        });        

        console.log(this.form.value);
  }

  Confirm() {

  }
  ChangeDropdown(tipo, evt) {
    if (tipo == 'tipolancamento') {
      console.log(this.form.value);
      this.form.controls['contaCorrenteTipoLancamentoId'].setValue(evt.id);
    }
  }
  onSubmit() {

  }


  LoadSelects() {
    this.genericList.ListCCTipoLancamento().subscribe(p => {
      let tmp = [];
      p.map(px => {
        tmp.push({ id: px.id, caption: px.descricao + ' - ' + px.tipo });
      });
      this.dropLancamento.SetItems(tmp);
      if (tmp.length > 0) {        
        this.dropLancamento.SetValue(tmp[0].id);                
        //this.form.controls['contaCorrenteTipoLancamentoId'].setValue(tmp[0].id);        
      }
      this.OnInitialize.emit(this);

    })
  }
}
