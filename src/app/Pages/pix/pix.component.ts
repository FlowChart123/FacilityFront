import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { WooviService } from 'src/app/Business/DataServices/WooviService';
import { PixForm } from 'src/app/Business/Models/pix-form';
import { ContaContabilService } from 'src/app/Business/DataServices/ContaContabilService';



@Component({
  selector: 'app-pix',
  templateUrl: './pix.component.html',
  styleUrls: ['./pix.component.css'],
})
export class PixComponent extends BasePageComponent implements OnInit {

  @Output() OnPaid = new EventEmitter<any>();
  constructor(
    private notifier: NotificationService, private ws: WooviService,
    private changes: ChangeDetectorRef) {
    super();
  }

  descricao = '';
  qrcode = null;
  brcode = null;
  expiresDate = null;
  value = 0.01;
  identiier = null;
  clocker = null;
  countTime = 0;
  isPaid = false;
  comprovante = null;

  ngOnInit(): void {
    var _payment = localStorage.getItem('payment');
    let payment = JSON.parse(_payment);
    console.log(payment);
    const agora = new Date();

    const formatoPersonalizado = agora
      .toLocaleTimeString('pt-BR', { hour12: false })
      .replace(/:/g, '_');
    let col = payment.tituloId + '_' + formatoPersonalizado;

    if (payment) {      
      let tmp = {
        correlationID: col,
        value: payment.valorParcela*100, //1 = 1 centavo
        customerName: payment.descricao,
        customerTaxID: '02155247052',
        tokenPix:payment.keyPix
      } as PixForm;      
      this.descricao = payment.descricao;
      this.value=payment.valorParcela;
      
      localStorage.removeItem('payment');
      this.ws.PixDirect(tmp).subscribe(px => {
        this.expiresDate = px.charge.expiresDate,
          this.brcode = px.charge.brCode,
          this.qrcode = px.charge.qrCodeImage
        this.identiier = px.charge.identifier;
        this.changes.detectChanges();
        this.clocker = window.setInterval(function () {
          this.verifyPayment();
        }.bind(this), 5000);
      })
    }
  }

  Adding() {
  }

  Edit(p) {
  }


  verifyPayment() {
    if (this.countTime > 100) {
      clearTimeout(this.clocker);
    }
    else {
      this.countTime++;
      this.ws.VerifyPayment(this.identiier).subscribe(px => {
        if (px != null) {
          clearTimeout(this.clocker);
          let tmp = {
            value: px.value / 100,
            paymentDate: px.paymentDate,
            receiverName: px.receiverName,
            transactionId: px.transactionId,
            cliente: px.cliente
          }
          this.comprovante = tmp;
          this.isPaid = true;
          //this.OnPaid.emit(null);
        }
      })
      //funcao para verificar se o pagamento foi concluido
      //se concluido retorna os dados de pagamento
    }
  }

  PrintContent() {
    super.onPrintByClass('printer');
  }

  copyToClipboard(val: string) {
    navigator.clipboard.writeText(val);
    alert('Código Pix copiado para a área de transferência!');
    // Aqui você poderia usar um Toast ou SnackBar para uma UX mais refinada
  }

  isExpired(): boolean {
    return new Date() > new Date(this.expiresDate);
  }
}
