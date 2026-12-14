import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input, ViewChildren, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { ProdutoTntService } from 'src/app/Business/DataServices/ProdutoTntService';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { SeletorMunicipiosModalComponent } from '../seletor-municipios-modal/seletor-municipios-modal.component';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { MDfeService } from 'src/app/Business/DataServices/MDfeService';
import { DtService } from 'src/app/Business/DataServices/DtService';
import { MDfePercursoListComponent } from '../mdfe-percurso-list/mdfe-percurso-list.component';

@Component({
  selector: 'app-mdfe-modal',
  templateUrl: './mdfe-modal.component.html',
  styleUrls: ['./mdfe-modal.component.css']
})
export class MDfeModalComponent implements OnInit, AfterViewInit {

  form: FormGroup;
  model: any;
  modal: NgbModalRef;
  parentId;
  romaneiosAssociados = [];

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @ViewChild('seletorMunicipios', { static: true }) seletorMunicipios: SeletorMunicipiosModalComponent
  

  @Output() OnUpdated = new EventEmitter<any>();

  constructor(
    private modalService: NgbModal,
    private fb: FormBuilder,
    private genericList: GenericListService,
    private mdfeService: MDfeService,
    private changer: ChangeDetectorRef,
    private dtService: DtService
  ) {

  }
  ngAfterViewInit(): void {
   
  }

  tabid = 1;
  ngOnInit(): void {
    setTimeout(() => {
      //o conteudo o tab tem que ser lido com o active tab
      //depois que foi lido pode voltar ao default 0
      this.tabid = 0;
    }, 500);
  }

  municipioInicioNome: '';
  municipioFinalNome: '';
  createForm() {

    if (this.model.municipioInicioTransporte) {
      this.municipioInicioNome = this.model.municipioInicioTransporte.nome;
    }
    if (this.model.municipioFinalTransporte) {
      this.municipioFinalNome = this.model.municipioFinalTransporte.nome;
    }

    this.form = this.fb.group({
      id: [this.model.id],
      dtId: [this.parentId],
      modalId: [this.model.modalId],
      municipioInicioTransporteId: [this.model.municipioInicioTransporteId, [Validators.required]],
      municipioFinalTransporteId: [this.model.municipioFinalTransporteId, [Validators.required]],
      mdfeTipoEmitenteId: [this.model.mdfeTipoEmitenteId, [Validators.required]],
      mdfeTipoEmissaoId: [this.model.mdfeTipoEmissaoId, [Validators.required]],
      mdfeTipoCargaId: [this.model.mdfeTipoCargaId],
      cepInicioTransporte: [this.model.cepInicioTransporte, [Validators.required]],
      cepFinalTransporte: [this.model.cepFinalTransporte, [Validators.required]],
      distancia: [this.model.distancia, [Validators.required]],
      numero: [this.model.numero, [Validators.required]],
      modelo: [this.model.modelo, [Validators.required]],
      indicadorCanalVerde: [this.model.indicadorCanalVerde],
      indicadorCarregamentoPosterior: [this.model.indicadorCarregamentoPosterior],

    });
    this.LoadSelects();
    
  }

  open(_model, dtId) {
    this.parentId = dtId;

    if (_model) {
      this.model = _model;
    }
    else {
      this.getNewModel();
    }
    this.createForm();

    this.modal = this.modalService.open(this.content, {
      // size: 'lg',
      //windowClass: 'modal-primary modal-large'
    });

    
  }


  getNewModel() {
    this.municipioFinalNome = '';
    this.municipioInicioNome = '';

    this.model = {
      id: null,
      dtId: this.parentId,
      modalId: null,
      municipioInicioTransporteId: null,
      municipioFinalTransporteId: null,
      mdfeTipoEmitenteId: null,
      mdfeTipoEmissaoId: null,
      mdfeTipoCargaId: null,
      cepInicioTransporte: null,
      cepFinalTransporte: null,
      distancia: null,
      numero: null,
      modelo: null,
      indicadorCanalVerde: false,
      indicadorCarregamentoPosterior: false,
    }
  }

  modoMunicipio = '';
  OpenMunicipio(modo) {
    this.modoMunicipio = modo;
    if (this.model)
      if (modo == 'inicio')
        this.seletorMunicipios.open(this.model.municipioInicioTransporteId);
      else
        this.seletorMunicipios.open(this.model.municipioFinalTransporteId);
    else
      this.seletorMunicipios.open(null);
  }

  close() {
    this.modal.close();
  }

  SaveEnd() {
    if (this.form.invalid) {
      return;
    }
    this.mdfeService.InsertOrUpdate(this.form.value).subscribe(px => {
      this.OnUpdated.emit(null);
      this.modal.close();
    });
  }

  MunicipioSelected(ev) {
    if (this.modoMunicipio == 'inicio') {
      this.municipioInicioNome = ev.nomeMunicipio;
      this.form.controls['municipioInicioTransporteId'].setValue(ev.municipioId);
      this.model.municipioInicioTransporteId = ev.municipioId;
    }
    else {
      this.municipioFinalNome = ev.nomeMunicipio;
      this.form.controls['municipioFinalTransporteId'].setValue(ev.municipioId);
      this.model.municipioFinalTransporteId = ev.municipioId;
    }
  }

  modals = [];
  tipoEmitentes = [];
  tiposEmissao = [];
  tiposCarga = [];

  LoadSelects() {
    this.genericList.ListModalCte().subscribe(px => {
      this.modals = px;
      if (!this.model.modalId && px.length > 0) {
        this.form.controls['modalId'].setValue(px[0].id);
      }
      setTimeout(() => {
        if (this.model.modalId) this.form.controls['modalId'].setValue(this.model.modalId);
      }, 100);

    });
    this.genericList.GetMDfeTipoEmitentes().subscribe(px => {
      this.tipoEmitentes = px;
      if (!this.model.mdfeTipoEmitenteId && px.length > 0) {
        this.form.controls['mdfeTipoEmitenteId'].setValue(px[0].id);
      }
      setTimeout(() => {
        if (this.model.mdfeTipoEmitenteId) this.form.controls['mdfeTipoEmitenteId'].setValue(this.model.mdfeTipoEmitenteId);
      }, 100);

    });
    this.genericList.GetMDfeTipoEmissao().subscribe(px => {
      this.tiposEmissao = px;
      if (!this.model.mdfeTipoEmissaoId && px.length > 0) {
        this.form.controls['mdfeTipoEmissaoId'].setValue(px[0].id);
      }
      setTimeout(() => {
        if (this.model.mdfeTipoEmissaoId) {
          this.form.controls['mdfeTipoEmissaoId'].setValue(this.model.mdfeTipoEmissaoId);
        }
      }, 100);
    });
    this.genericList.GetMDfeTipoCarga().subscribe(px => {
      this.tiposCarga = px;
      if (!this.model.mdfeTipoCargaId && px.length > 0) {
        this.form.controls['mdfeTipoCargaId'].setValue(px[0].id);
      }
      setTimeout(() => {
        if (this.model.mdfeTipoCargaId) this.form.controls['mdfeTipoCargaId'].setValue(this.model.mdfeTipoCargaId);
      }, 100);
    });
    this.getRomaneiosForDt();
  }

  getRomaneiosForDt() {
    let tmp = {
      dtId: this.parentId,
      mdfeId: this.model.id
    };


    this.dtService.LoadBucketByMDFE(tmp).subscribe(px => {
      console.log(px);
      this.romaneiosAssociados = px;
    })
  }

  AssignRomaneios() {

    let r = this.romaneiosAssociados;
    let tmp = {
      mdfeId: this.model.id,
      romaneios: r,
      dtId: this.parentId
    };

    this.dtService.AssignRomaneiosMdfe(tmp).subscribe(px => {
      this.getRomaneiosForDt();
    })
  }

  InitPercurso(ev){    
    var t = ev as MDfePercursoListComponent;
    //t.Load('6577C62B-C999-4880-9AD0-E8B36A0CBEBC');
    t.Load(this.model.id);      
  }
}
