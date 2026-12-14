import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-nota-fiscal-participante',
  templateUrl: './nota-fiscal-participante.component.html',
  styleUrls: ['./nota-fiscal-participante.component.sass']
})
export class NotaFiscalParticipanteComponent implements OnInit {

  @Input() Title='PARTICIPANTE';
  @Input() data;

  constructor() { }

  ngOnInit(): void {
  }

  abrirMapa(d) {
  const lat = d.latitude.toString();
  const lng = d.longitude.toString();
  const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  window.open(url, '_blank');
}

}
