import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";

@Component({
  selector: "app-cte-endereco-servico",
  templateUrl: "./cte-endereco-servico.component.html",  
})
export class CteEnderecoServicoComponent implements OnInit {
  constructor(private fb: FormBuilder) {}
  form: FormGroup;
  _ufs: any[];
  ngOnInit(): void {
    this.createForm();
  }

  createForm() {
    this.form = this.fb.group({
      idEstadoColeta: ["", []],
      idCidadeColeta: ["", []],
      idEstadoDestinoServico: ["", []],
      idCidadeDestinoServico: ["", []],
      idCidadeServico: ["", []],
      idEstadoServico: ["", []],
    });
  }

  _cidadesEstadosServicos: any[];
  public onChangeServicoUf(event: Event) {
    this.form.controls["idEstadoServico"].setValue(
      (event.target as HTMLSelectElement).value
    );
  }
}
