import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule, DecimalPipe, DatePipe } from '@angular/common';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-pix-comprovante',  
  providers: [CommonModule, DecimalPipe, DatePipe],    
  templateUrl: './pix-comprovante.component.html',
  styleUrls: ['./pix-comprovante.component.css']
})
export class PixComprovanteComponent implements OnInit {

  constructor() { }
  @ViewChild('receiptContent') receiptElement!: ElementRef;


  @Input() data={
    value: 0,
    paymentDate: new Date(),
    receiverName: '',
    transactionId: '',
    cliente:''
  }
  
  ngOnInit(): void {
  }


  public generatePDF(content: HTMLElement) {
    
    // 1. Configurações do html2canvas para garantir boa qualidade e capturar estilos
    const options = {
      scale: 2, // Aumenta a resolução da captura (evita PDF pixelado)
      useCORS: true, // Permite carregar imagens de outros domínios se houver (como logos)
      backgroundColor: '#ffffff', // Garante fundo branco se o CSS não definir
      logging: false, // Desativa logs no console
    };

    // 2. Transforma o HTML em um Canvas (Imagem)
    html2canvas(content, options).then((canvas) => {
      
      // 3. Define as dimensões da imagem capturada
      const imgData = canvas.toDataURL('image/png');
      
      // 4. Cria o documento PDF (formato 'p'ortrait, unidade 'mm', tamanho 'a4')
      const pdf = new jsPDF('p', 'mm', 'a4');

      // 5. Cálculos para ajustar a imagem ao tamanho A4 preservando a proporção
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      
      const finalImgWidth = imgWidth * ratio;
      const finalImgHeight = imgHeight * ratio;

      // Centraliza horizontalmente no PDF
      const xOffset = (pdfWidth - finalImgWidth) / 2; 
      const yOffset = 20; // Margem do topo

      // 6. Adiciona a imagem ao PDF
      // 'FAST' ajuda a manter o arquivo menor e é suficiente para texto/vetor
      pdf.addImage(imgData, 'PNG', xOffset, yOffset, finalImgWidth, finalImgHeight, undefined, 'FAST');

      // 7. Salva o arquivo com um nome dinâmico
      const formattedDate = this.data.paymentDate; //this.data.paymentDate.toISOString().substring(0, 10);
      pdf.save(`comprovante-pix-${formattedDate}-${this.data.transactionId.substring(0, 8)}.pdf`);
    
    }).catch((error) => {
      console.error('Erro ao gerar o PDF:', error);
      alert('Não foi possível gerar o PDF. Por favor, tente novamente.');
    });
  }

  goBack() {    
    console.log('Voltando...');
  }

  shareReceipt(){
    // Verificamos se o elemento já existe no DOM (o "menor" detalhe que evita erros)
    if (this.receiptElement) {
      this.generatePDF(this.receiptElement.nativeElement);
    } else {
      console.error('O elemento do comprovante ainda não foi renderizado.');
    }
  }
}
