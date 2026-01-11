import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Publication } from 'src/models/Publication';
import { MembreService } from 'src/services/membre.service';
import { PublicationService } from 'src/services/publication.service';

@Component({
  selector: 'app-affecter-element',
  templateUrl: './affecter-element.component.html',
  styleUrls: ['./affecter-element.component.css']
})
export class AffecterElementComponent implements OnInit{

  publications !: Publication[]
  publicationsAffecte !: Publication[]
  idMembre!: number;
  constructor(private MS: MembreService, private PS: PublicationService, private activatedRoute: ActivatedRoute){}

  ngOnInit(): void {
    this.idMembre= this.activatedRoute.snapshot.params['id']
    this.PS.getAllPublications().subscribe((pubs)=>{
      this.publications=pubs;
      this.chargerPublicationsAffecte();
    })
    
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

}
