import { Component, OnInit } from '@angular/core';
import { MembreService } from 'src/services/membre.service';

@Component({
  selector: 'app-affecter-encadrent-dialog',
  templateUrl: './affecter-encadrent-dialog.component.html',
  styleUrls: ['./affecter-encadrent-dialog.component.css']
})
export class AffecterEncadrentDialogComponent implements OnInit{
  etudiants: any[] = [];
  enseignants: any[] = [];
  selectedEtudiantId: number = 0;
  selectedEnseignantId: number = 0;
  constructor(private MS: MembreService){}
  ngOnInit(): void {
      this.chargerEtudiants();
      this.chargerEnseignants();
  }
  chargerEtudiants(){
    this.MS.getAllMembres().subscribe((res)=>{
      this.etudiants = res.filter(membre =>membre.type ==='etd')
    })
  }
  chargerEnseignants(){
    this.MS.getAllMembres().subscribe((res)=>{
      this.enseignants = res.filter(membre =>membre.type ==='enc')
    })
  }
}
