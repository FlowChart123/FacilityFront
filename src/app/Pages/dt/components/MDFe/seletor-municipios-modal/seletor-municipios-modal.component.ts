import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';

@Component({
  selector: 'app-seletor-municipios-modal',
  templateUrl: './seletor-municipios-modal.component.html',
  styleUrls: ['./seletor-municipios-modal.component.css']
})
export class SeletorMunicipiosModalComponent implements OnInit {

  constructor(
    private modalService: NgbModal,
    private genericList: GenericListService,
    private changer: ChangeDetectorRef
  ) { }

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;

  @Output() OnSelect = new EventEmitter<any>();

  modal: NgbModalRef;
  municipioId = null;
  estadoId = null;
  uf: '';

  municipios: any[];
  estados = [];

  ngOnInit(): void {
  }

  open(municipioId) {

    this.municipios=[];
    this.estados=[];

    this.modal = this.modalService.open(this.content, {
      size: 'md',
      //windowClass: 'modal-primary modal-large'
    });

    if (municipioId) {
      this.genericList.MunicipioById(municipioId).subscribe(px => {
        if (px) {
          this.uf = px.uf;
          let _estados = [];

          this.genericList.ListEstados().subscribe(p => {
            _estados = p;
            this.genericList.ListMunicipios(px.uf).subscribe(m => {
              this.municipios = m;
              this.municipioId = municipioId;

              this.estados = _estados;
              this.estadoId = px.estadoId;
            })
          });
        }
      });
    }
    else {
      //pegar o primeiro estado, o primeiro municipio        
      let _estados = [];
      this.genericList.ListEstados().subscribe(p => {
        _estados = p;
        this.uf = p.uf;

        this.genericList.ListMunicipios(p[0].uf).subscribe(m => {
          this.municipios = m;
          this.municipioId = m[0].id;

          this.estados = _estados;
          this.estadoId = p[0].id
        })
      });
    }
  }

  OnEstadoChange() {
    let e = this.estados.filter(px => {
      return px.id == this.estadoId;
    })[0];
    this.municipios=[];

    this.genericList.ListMunicipios(e.uf).subscribe(m => {
      this.municipios = m;
      this.municipioId = m[0].id;
    })
  }

  Confirm() {

   let e = this.municipios.filter(p => {
      return p.id == this.municipioId;
    })[0];


    let tmp={
      estadoId: this.estadoId,
      municipioId: this.municipioId,
      nomeMunicipio: e.nome
    }
    this.OnSelect.emit(tmp);
    this.modal.close();
  }
}
