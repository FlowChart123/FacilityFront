import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { SeletorAutocompleteComponent } from 'src/app/Pages/pessoa/components/seletor-autocomplete/seletor-autocomplete.component';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';

@Component({
  selector: 'app-cep-list-top-seletor',
  templateUrl: './cep-list-top-seletor.component.html',
})
export class CepListTopSeletorComponent implements OnInit {

    @ViewChild("dropdownUF") dropdownUF: SeletorDropdownComponent;
    @ViewChild("dropdownMun") dropdownMun: SeletorDropdownComponent;
    @ViewChild("dropdownBairro") dropdownBairro: SeletorAutocompleteComponent;
    
  

    @Output() OnSelectionChange=new EventEmitter<any>();

  constructor(
    private changer: ChangeDetectorRef,
    private genericLists: GenericListService
  ) { }

  ngOnInit(): void {
    this.LoadSelects();
  }


  
  LoadSelects() {
    // setTimeout(() => {            
    //     this.changer.detectChanges();    
    //     this.tenantService.List().subscribe(p=>{
    //       let tmp=[];      
    //       p.map(e=> {
    //         tmp.push({id:e.id,caption:e.nome});
    //       });      
    //       this.dropdownTenants.SetItems(tmp);
    //       this.dropdownTenants.SetValue(this.model.tenantId);
    //     });
    // }, 10);

    setTimeout(() => {
      this.changer.detectChanges();
      this.genericLists.UFDistintas().subscribe(p => {
        let tmp = [];
        tmp.push({ id: null, caption:'Selcione...' });
        p.map(e => {
          tmp.push({ id: e.uf, caption: e.uf });
        });
        this.dropdownUF.SetItems(tmp);
        if (tmp.length > 0) {
          this.dropdownUF.SetValue(tmp[0].id);
          this.GetMunicipios(tmp[0].id);
        }
      });


    }, 300);
  }

  GetMunicipios(uf) {
    this.dropdownBairro.SetItems([]);    
    this.genericLists.MunDistintos(uf).subscribe(p => {
    
      let tmp = [];
      tmp.push({ id: null, caption:'Selcione...' });
      p.map(e => {
        tmp.push({ id: e.id, caption: e.municipioNome });
      });
      this.dropdownMun.SetItems(tmp);
      if (tmp.length > 0) {
       // this.dropdownMun.SetValue(tmp[0].id);
        this.GetBairros(tmp[0].id);
      }
    });
  }

  GetBairros(munId) {
    //this.dropdownCep.SetItems([]);
    if (munId==null) return;
    this.genericLists.BairrosDistintos(munId).subscribe(p => {
      
      let tmp = [];
      tmp.push({ id: null, caption:'Selcione...' });
      p.map(e => {
        tmp.push({ id: e.id, caption: e.nome });
      });
      this.dropdownBairro.SetItems(tmp);
      if (tmp.length > 0)
      {
        this.dropdownBairro.SetValue(tmp[0].id);
        //this.GetCeps(tmp[0].id);
      }
    });
  }

  // GetCeps(bid) {
  //   this.genericLists.CepsPorBairro(bid).subscribe(p => {
      
  //     let tmp = [];
  //     tmp.push({ id: null, caption:'Selcione...' });
  //     p.map(e => {
  //       tmp.push({ id: e.cep, caption: e.cep });
  //     });

  //     this.dropdownCep.SetItems(tmp);
  //     if (tmp.length > 0)
  //       this.dropdownCep.SetValue(tmp[0].id);
  //   });
  // }


  ChangeDropdown(tipo, evt) {
    if (tipo == 'uf') {
      this.GetMunicipios(evt.id);
    }    
    if (tipo == 'bairro') {
     // this.GetCeps(evt.id);
    }

    var tmp={
      uf: this.dropdownUF.GetValue()!=null ? this.dropdownUF.GetValue().id:null,
      municipio: this.dropdownMun.GetValue()!=null ? this.dropdownMun.GetValue().id:null,
      bairro: this.dropdownBairro.GetValue()!=null ? this.dropdownBairro.GetValue().id:null,    
    }
    this.OnSelectionChange.emit(tmp);
  }

  ChangeMun(ev)
  {
    if (ev.id)
      this.GetBairros(ev.id);
    else{
        this.dropdownBairro.SetItems([]);
    }
  }
}
