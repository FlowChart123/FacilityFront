import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { formatDate } from '@angular/common';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { MatrixNotaFiscalModalComponent } from '../matrix-pendencia-page/components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';

@Component({
  selector: 'app-nota-fiscal',
  templateUrl: './nota-fiscal.component.html',
  styleUrls: ['./nota-fiscal.component.css']
})
export class NotaFiscalPageComponent extends BasePageComponent implements OnInit, AfterViewInit {


  Edit(l: any) {
    throw new Error('Method not implemented.');
  }
  Adding() {
    throw new Error('Method not implemented.');
  }
  PrintContent() {
    throw new Error('Method not implemented.');
  }

  constructor(
    private dashboardService: DashboardService,
    private documentoService: DocumentosService
  ) {
    super();

  }



  ngOnInit(): void {

  }

  ChangeTab(evt){
    if (evt==1)
    {
      EventEmitterService.get('header-codigo-cliente').emit('show');
    }
    else{
      EventEmitterService.get('header-codigo-cliente').emit('hide');
    }
  }

  ngAfterViewInit(): void {
    //EventEmitterService.get('header-data').emit('show');
    //EventEmitterService.get('header-codigo-cliente').emit('show');
  }
}

//comentario4
