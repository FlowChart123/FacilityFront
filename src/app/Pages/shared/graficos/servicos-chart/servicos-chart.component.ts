import { Component, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { ChartOptions, ChartType, ChartDataSets, Chart } from 'chart.js';
import { Label, BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-servicos-chart',
  templateUrl: './servicos-chart.component.html',
  styleUrls: ['./servicos-chart.component.css']
})
export class ServicosChartComponent {

  public barChartOptions: ChartOptions = {
    responsive: true,
    scales: {
      xAxes: [{
        ticks: {
          min: 0
        }
      }],
    },
    legend: {
      labels: {
        filter: function (item, chart) {
          // Logic to remove a particular legend item goes here
          return !item.text.includes('Qtd');
        }
      }
    }
  };
  public barChartLabels: Label[] = ['2006', '2007', '2008', '2009', '2010', '2011', '2012']; //guarda de local para exemplo
  public barChartType: ChartType = 'horizontalBar';
  public barChartLegend = true;
  public barChartPlugins = [];
  public barChartData: ChartDataSets[] = [
    { data: [], label: 'Notas' },
    //{ data: [], label: 'Total Geral'} //outra série
  ];

  getColor(percent,opacity) {
    let vr = parseFloat(percent);
    if (vr < 25) {
      return `rgba(217,37,80,${opacity}`;
    }
    else if (vr > 25 && vr < 50) {
      return `rgba(247,185,36,${opacity}`;
    }
    else if (vr > 50 && vr < 75) {
      return `rgba(58,196,125,${opacity}`;
    }
    else if (vr > 75) {
      return `rgba(63,106,216,${opacity}`;
    }
  }

  SetData(d) {
    this.barChartData = [];
    this.barChartLabels = [];

    let _serieA = [];
    let _qtdTotal = 0;

    d.map(px => {      
      
      _serieA.push(px.servicos);
      _serieA.push(px.sucesso);
      _serieA.push(px.insucesso);
      _serieA.push(px.naoEfetuadas);

      _qtdTotal = px.totalDocs;
            
      this.barChartLabels.push('Serviços: ' + (px.servicos? px.servicos : ''));
      this.barChartLabels.push('Sucesso: ' + (px.sucesso ? px.sucesso : '' ));
      this.barChartLabels.push('Insucesso: ' + (px.insucesso ? px.insucesso : '' ));
      this.barChartLabels.push('Não Efetuadas: ' + (px.naoEfetuadas? px.naoEfetuadas :''));
    })
  
    this.barChartLabels.unshift('Total Docs: ' + (_qtdTotal ? _qtdTotal : ''));
    _serieA.unshift(_qtdTotal);

    let barColors = [
      'rgba(255, 99, 132, 0.6)',
      'rgba(54, 162, 235, 0.6)',
      'rgba(255, 206, 86, 0.6)',
      'rgba(75, 192, 192, 0.6)',
      'rgba(153, 102, 255, 0.6)'
    ]; //guarda de local para cores pre-definidas pastel

    barColors=[];
    let hoverBarColors=[];
    let count=0;
    _serieA.map(px=>{ 
      if (count==0){ //total geral
        barColors.push('rgba(100,100,200,0.8)');
        hoverBarColors.push('rgba(100,100,200,0.9)');
      }
      else{
        let percent= parseFloat(((px/_qtdTotal)*100).toString()).toFixed(2);
        barColors.push(this.getColor(percent,'0.8'));
        hoverBarColors.push(this.getColor(percent,'0.9'));
      }
      count++;
    })

    let tmp = [
      { data:_serieA, label: 'Qtd', backgroundColor: barColors, hoverBackgroundColor: hoverBarColors },
      // {data:_qtdTotal, label:'Total Geral'}
    ];
    this.barChartData = tmp;
  }


  constructor() {
    Chart['elements'].Rectangle.prototype.draw = function (ev) {
      var ctx = this._chart.ctx;

      var vm = this._view;
      var left, right, top, bottom, signX, signY, borderSkipped, radius;
      var borderWidth = vm.borderWidth;

      // Set Radius Here
      // If radius is large enough to cause drawing errors a max radius is imposed
      var cornerRadius = 2;

      left = vm.base;
      right = vm.x;
      top = vm.y - vm.height / 2;
      bottom = vm.y + vm.height / 2;
      signX = right > left ? 1 : -1;
      signY = 1;
      borderSkipped = vm.borderSkipped || 'left';

      // Canvas doesn't allow us to stroke inside the width so we can
      // adjust the sizes to fit if we're setting a stroke on the line
      if (borderWidth) {
        // borderWidth shold be less than bar width and bar height.
        var barSize = Math.min(Math.abs(left - right), Math.abs(top - bottom));
        borderWidth = borderWidth > barSize ? barSize : borderWidth;
        var halfStroke = borderWidth / 2;
        // Adjust borderWidth when bar top position is near vm.base(zero).
        var borderLeft = left + (borderSkipped !== 'left' ? halfStroke * signX : 0);
        var borderRight = right + (borderSkipped !== 'right' ? -halfStroke * signX : 0);
        var borderTop = top + (borderSkipped !== 'top' ? halfStroke * signY : 0);
        var borderBottom = bottom + (borderSkipped !== 'bottom' ? -halfStroke * signY : 0);
        // not become a vertical line?
        if (borderLeft !== borderRight) {
          top = borderTop;
          bottom = borderBottom;
        }
        // not become a horizontal line?
        if (borderTop !== borderBottom) {
          left = borderLeft;
          right = borderRight;
        }
      }

      ctx.beginPath();
      ctx.fillStyle = vm.backgroundColor;
      ctx.strokeStyle = vm.borderColor;
      ctx.lineWidth = borderWidth;

      // Corner points, from bottom-left to bottom-right clockwise
      // | 1 2 |
      // | 0 3 |
      var corners = [
        [left, bottom],
        [left, top],
        [right, top],
        [right, bottom]
      ];

      // Find first (starting) corner with fallback to 'bottom'
      var borders = ['bottom', 'left', 'top', 'right'];
      var startCorner = borders.indexOf(borderSkipped, 0);
      if (startCorner === -1) {
        startCorner = 0;
      }

      function cornerAt(index) {
        return corners[(startCorner + index) % 4];
      }

      // Draw rectangle from 'startCorner'
      var corner = cornerAt(0);
      var width, height, x, y, nextCorner, nextCornerId
      var x_tl, x_tr, y_tl, y_tr;
      var x_bl, x_br, y_bl, y_br;
      ctx.moveTo(corner[0], corner[1]);

      for (var i = 1; i < 4; i++) {
        corner = cornerAt(i);
        nextCornerId = i + 1;
        if (nextCornerId == 4) {
          nextCornerId = 0
        }

        nextCorner = cornerAt(nextCornerId);

        width = corners[2][0] - corners[1][0];
        height = corners[0][1] - corners[1][1];
        x = corners[1][0];
        y = corners[1][1];
        radius = cornerRadius;

        // Fix radius being too large        
        if (radius > Math.abs(height) / 2) {
          radius = Math.floor(Math.abs(height) / 2);
        }
        if (radius > Math.abs(width) / 2) {
          radius = Math.floor(Math.abs(width) / 2);
        }
        ctx.moveTo(x, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x, y + height);
      }
      ctx.fill();
      if (borderWidth) {
        ctx.stroke();
      }
    };
  }
}
