import { ChangeDetectorRef, Component, ElementRef, OnInit, Output, QueryList, TemplateRef, ViewChild, EventEmitter, Input } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ContentRef } from '@ng-bootstrap/ng-bootstrap/util/popup';

@Component({
  selector: 'app-impresso-seletor',
  templateUrl: './impresso-seletor.component.html',
  styleUrls: ['./impresso-seletor.component.css']
})
export class ImpressoSeletorComponent implements OnInit {

  @ViewChild('content', { static: true }) content: TemplateRef<NgbModal>;
  @Output() OnSelection=new EventEmitter<any>();

  private modal: NgbModalRef;
  @Input() id!:any;
  @Output() idChange = new EventEmitter<any>();

  constructor(private modalService: NgbModal,private detector: ChangeDetectorRef) {    
     }

  ngOnInit(): void {
  }

  open() {
    this.modal = this.modalService.open(this.content, {
      size: 'lg',
      windowClass: 'modal-primary modal-large'
    });
  }

  Select(d)
  {
    this.OnSelection.emit(d);
  }
  
  close() {
    this.modal.close();
  }

  Confirm(item) {   
    this.id=item.id;
    this.idChange.emit(this.id);        
    this.modal.close();
  }

}
