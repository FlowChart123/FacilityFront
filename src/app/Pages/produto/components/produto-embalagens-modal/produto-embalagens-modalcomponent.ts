import { ChangeDetectorRef, Component, ElementRef, EventEmitter, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { ProdutoEmbalagenstModalContentComponent } from './produto-embalagens-modal-content/produto-embalagens-modal-content.component';
import { ProdutoEmbalagensService } from 'src/app/Business/DataServices/ProdutoEmbalagensService';


@Component({
  selector: 'app-produto-embalagens-modal',
  templateUrl: './produto-embalagens-modal.component.html',  
})
export class ProdutoEmbalagensModalComponent implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;
  @Output() OnUpdated = new EventEmitter<any>();
  formulario: ProdutoEmbalagenstModalContentComponent;

  constructor(private modalService: NgbModal,
    private service: ProdutoEmbalagensService
  ) { }

  closeResult: string;

  ngOnInit(): void {

  }

  _model=null;
  produtoId=null;
  open(model, _produtoId) {
    this.produtoId=_produtoId;
    this._model=model;    
    var resulter = this.modalService.open(this.content, {
      size: 'lg'
    }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });


  
  }

  Confirm() {        
    if (this.formulario.form.invalid) { return; }      
    var vr = this.formulario.form.value;
    
    this.service.InsertOrUpdate(vr).subscribe(px=>{
      if (!this._model){          
          this._model=px;
          this.formulario.SetData(this._model, this.produtoId );
          this.OnUpdated.emit(null);
      }
      else  {
        this.modalService.dismissAll();
        this.OnUpdated.emit(null);
      }
    });
    
  }
  ChangeDropdown(tipo, evt) {

  }
  onSubmit() {

  }
  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

  OnInitializeForm(ev){    
    let dtx=ev as ProdutoEmbalagenstModalContentComponent;    
    this.formulario=dtx;    
    dtx.SetData(this._model, this.produtoId );
  }
}
