import { Component, OnInit } from '@angular/core';
import { ChartDataset, ChartOptions } from 'chart.js';
import { MembreService } from 'src/services/membre.service';
import { EvenementService } from 'src/services/evenement.service';
import { PublicationService } from 'src/services/publication.service';
import { OutilService } from 'src/services/outil.service';
import { Membre } from 'src/models/Membre';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  // ===== KPI =====
  Nb_Membres = 0;
  Nb_Evenements = 0;
  Nb_Outils = 0;
  Nb_Publications = 0;

  // ===== PIE MEMBRES =====
  pieLabels: string[] = ['Étudiants', 'Enseignants'];
  pieData: ChartDataset<'pie'>[] = [];
  pieOptions: ChartOptions<'pie'> = { responsive: true };

  // ===== BAR PUBLICATIONS PAR TYPE =====
  pubTypeLabels: string[] = [];
  pubTypeData: ChartDataset<'bar'>[] = [];
  barOptions: ChartOptions<'bar'> = { responsive: true };

  // ===== LINE PUBLICATIONS PAR ANNÉE =====
  pubYearLabels: string[] = [];
  pubYearData: ChartDataset<'line'>[] = [];
  lineOptions: ChartOptions<'line'> = { responsive: true };

  // ===== BAR ÉTUDIANTS PAR DIPLÔME =====
  diplomeLabels: string[] = [];
  diplomeData: ChartDataset<'bar'>[] = [];

  // ===== BAR ENSEIGNANTS PAR ÉTABLISSEMENT =====
  etabLabels: string[] = [];
  etabData: ChartDataset<'bar'>[] = [];

  // ===== EVENTS =====
  eventsFuture: any[] = [];
  eventsPast: any[] = [];

  constructor(
    private MS: MembreService,
    private ES: EvenementService,
    private PS: PublicationService,
    private OS: OutilService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard() {

    // ================= MEMBRES =================
    this.MS.getAllMembres().subscribe((res: Membre[]) => {
      this.Nb_Membres = res.length;

      const etudiants = res.filter(m => m.type === 'etd');
      const enseignants = res.filter(m => m.type === 'enc');

      // PIE
      this.pieData = [{
        data: [etudiants.length, enseignants.length],
        label: 'Répartition'
      }];

      // ÉTUDIANTS PAR DIPLÔME
      const diplomeMap: any = {};
      etudiants.forEach(e => {
        diplomeMap[e.diplome] = (diplomeMap[e.diplome] || 0) + 1;
      });
      this.diplomeLabels = Object.keys(diplomeMap);
      this.diplomeData = [{
        data: Object.values(diplomeMap),
        label: 'Étudiants'
      }];

      // ENSEIGNANTS PAR ÉTABLISSEMENT
      const etabMap: any = {};
      enseignants.forEach(e => {
        etabMap[e.etablissement] = (etabMap[e.etablissement] || 0) + 1;
      });
      this.etabLabels = Object.keys(etabMap);
      this.etabData = [{
        data: Object.values(etabMap),
        label: 'Enseignants'
      }];
    });

    // ================= PUBLICATIONS =================
    this.PS.getAllPublications().subscribe(res => {
      this.Nb_Publications = res.length;

      // PAR TYPE
      const typeMap: any = {};
      res.forEach((p: any) => {
        typeMap[p.type] = (typeMap[p.type] || 0) + 1;
      });
      this.pubTypeLabels = Object.keys(typeMap);
      this.pubTypeData = [{
        data: Object.values(typeMap),
        label: 'Publications'
      }];

      // PAR ANNÉE
      const yearMap: any = {};
      res.forEach((p: any) => {
        const year = new Date(p.date).getFullYear();
        yearMap[year] = (yearMap[year] || 0) + 1;
      });
      this.pubYearLabels = Object.keys(yearMap);
      this.pubYearData = [{
        data: Object.values(yearMap),
        label: 'Publications'
      }];
    });

    // ================= EVENEMENTS =================
    this.ES.GetAllEvents().subscribe(res => {
      this.Nb_Evenements = res.length;
      const today = new Date();

      this.eventsFuture = res.filter((e: any) => new Date(e.dateDebut) >= today);
      this.eventsPast = res.filter((e: any) => new Date(e.dateDebut) < today);
    });

    // ================= OUTILS =================
    this.OS.getAllTools().subscribe(res => this.Nb_Outils = res.length);
  }
}
