import { Component } from '@angular/core';
import { EvenementService } from 'src/services/evenement.service';
import { MembreService } from 'src/services/membre.service';
import { ChartDataset, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  Nb_Membres: number = 0;
  Nb_Evenements: number = 0;
  Nb_Outils: number = 0;
  Nb_Publications: number = 0;
  chartData: ChartDataset[] = [
    {
      // ⤵️ Add these
      label: '$ in millions',
      data: [ 1551, 1688, 1800, 1895, 2124, 2124 ]
    }
  ];
  chartLabels: string[] = ['A', 'B', 'C', 'D', 'E','F'];
  chartOptions: ChartOptions = {};
  constructor(private Ms: MembreService, private Es: EvenementService){
    this.Ms.GetAllMembres().subscribe((resMembre)=>{
      this.Nb_Membres=resMembre.length
    });
    this.Es.GetAllEvents().subscribe((resEvenement)=>{
      this.Nb_Evenements=resEvenement.length
    })
  }
}
