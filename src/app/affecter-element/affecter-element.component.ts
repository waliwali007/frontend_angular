import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Publication } from 'src/models/Publication';
import { Outil } from 'src/models/Outil';
import { MembreService } from 'src/services/membre.service';
import { PublicationService } from 'src/services/publication.service';
import { OutilService } from 'src/services/outil.service';

@Component({
  selector: 'app-affecter-element',
  templateUrl: './affecter-element.component.html',
  styleUrls: ['./affecter-element.component.css']
})
export class AffecterElementComponent implements OnInit{

  publications !: Publication[]
  publicationsAffecte !: Publication[]
  outils!: Outil[];
  outilsAffectes!: Outil[];
  idMembre!: number;
  mode: 'publication' | 'outil' = 'publication';  // radio 
  constructor(private MS: MembreService, private PS: PublicationService, private OS:OutilService, private activatedRoute: ActivatedRoute){}

  ngOnInit(): void {
    this.idMembre = this.activatedRoute.snapshot.params['id'];

    this.PS.getAllPublications().subscribe(pubs => {
      this.publications = pubs;
      this.chargerPublicationsAffecte();
    });

    this.chargerOutils();
  }

  chargerPublicationsAffecte(){
    this.MS.findPublicationsByAuteur(this.idMembre).subscribe((res)=>{
      this.publicationsAffecte= res
    })
  }

  estAffectee(idPublication: number): boolean {
    return this.publicationsAffecte?.some(p => p.id === idPublication);
  }

  affecterPublication(idPublication: number){ 
    this.MS.affecterPublication(this.idMembre,idPublication).subscribe(()=>{
      window.location.reload()
    })
  }

  supprimerPublication(idPublication: number) {
    this.MS.deletePublicationsDeAuteur(this.idMembre, idPublication)
      .subscribe(() => {
        this.publicationsAffecte =
          this.publicationsAffecte.filter(p => p.id !== idPublication);
      });
  }

  chargerOutils() {
    this.OS.getAllTools().subscribe(res => {
      this.outils = res;
      this.chargerOutilsAffectes();
    });
  }

  chargerOutilsAffectes() {
    this.MS.findOutilByMembre(this.idMembre).subscribe(res => {
      this.outilsAffectes = res;
    });
  }

  estOutilAffecte(idOutil: number): boolean {
    return this.outilsAffectes?.some(o => o.id === idOutil);
  }

  affecterOutil(idOutil: number) {
    this.MS.affecterOutil(this.idMembre, idOutil).subscribe(() => {
      this.outilsAffectes.push(this.outils.find(o => o.id === idOutil)!);
    });
  }

  supprimerOutil(idOutil: number) {
    this.MS.deleteOutilDeMembre(this.idMembre, idOutil).subscribe(() => {
      this.outilsAffectes =
        this.outilsAffectes.filter(o => o.id !== idOutil);
    });
  }



}
