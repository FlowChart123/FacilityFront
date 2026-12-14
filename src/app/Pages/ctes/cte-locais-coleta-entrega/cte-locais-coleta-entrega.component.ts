import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";

@Component({
  selector: "app-cte-locais-coleta-entrega",
  templateUrl: "./cte-locais-coleta-entrega.component.html",  
})
export class CteLocaisColetaEntregaComponent implements OnInit {
  constructor(private fb: FormBuilder) {}
  form: FormGroup;
  _filiais: any[];
  _ufs: any[];
  _cidadesCLUf: any[];

  ngOnInit(): void {
    this.createForm();
  }

  createForm() {
    this.form = this.fb.group({});
  }

  _cidadesDestinoServicoUf: any[];
  public onChangeLocalDestinoServicoUf(event: Event) {
    this.form.controls["idEstadoDestinoServico"].setValue(
      (event.target as HTMLSelectElement).value
    );
  }

  public onChangeLocalColetaUf(event: Event) {
    this.form.controls["idEstadoColeta"].setValue(
      (event.target as HTMLSelectElement).value
    );
  }
}
