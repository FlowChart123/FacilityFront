import { Component, Input, OnInit } from "@angular/core";

@Component({
  selector: "app-envolvidos",
  templateUrl: "./envolvidos.component.html",
})
export class EnvolvidosComponent implements OnInit {
  constructor() {}

  @Input() pessoa;
  @Input() endereco;
  @Input() contato;
  @Input() titulo;

  ngOnInit(): void {}

  public dispatchObjects(p, e, c, t) {
    this.pessoa = p;
    this.endereco = e;
    this.contato = c;
    this.titulo = t;
  }
}
