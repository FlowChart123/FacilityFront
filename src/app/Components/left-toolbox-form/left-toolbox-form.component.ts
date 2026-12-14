import { Component, OnInit, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
declare var html2canvas: any;

@Component({
  selector: 'app-left-toolbox-form',
  templateUrl: './left-toolbox-form.component.html',
  styleUrls: ['./left-toolbox-form.component.sass']
})
export class LeftToolboxFormComponent implements OnInit {
  @Output() OnAdding = new EventEmitter<any>();
  @Output() OnPrint = new EventEmitter<any>();


  @ViewChild('screen') screen: ElementRef;
  @ViewChild('canvas') canvas: ElementRef;
  @ViewChild('downloadLink') downloadLink: ElementRef;


  constructor() { }

  ngOnInit(): void {
  }

  Adding() {
    this.OnAdding.emit();
  }
  PrintContent() {
    
    html2canvas(document.body).then(canvas => {
      this.canvas.nativeElement.src = canvas.toDataURL();
      this.downloadLink.nativeElement.href = canvas.toDataURL('image/png');
      this.downloadLink.nativeElement.download = 'print-screen.png';
      this.downloadLink.nativeElement.click();
    });

    this.OnPrint.emit();
  }
}
