import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MembreService } from '../../services/membre.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-membre-form',
  templateUrl: './membre-form.component.html',
  styleUrls: ['./membre-form.component.css']
})
export class MembreFormComponent implements OnInit{
  constructor(private MS:MembreService, private router:Router, private activatedRoute:ActivatedRoute){}
  
  form!: FormGroup
  isUpdateMode: boolean = false;
  encadrantActuel: any = null;

  formatDateForInput(date: any): string | null {
  if (!date) return null;
  const d = new Date(date);
  return d.toISOString().split('T')[0]; // yyyy-MM-dd
}

  
  ngOnInit(){
    const idCourant = this.activatedRoute.snapshot.params['id']
    
    if(idCourant){
      this.isUpdateMode = true;
      this.MS.getMembreById(idCourant).subscribe((m)=>{
        this.encadrantActuel = m.encadrant;
        this.form = new FormGroup({
          type: new FormControl(m.type),
          cin: new FormControl(m.cin),
          nom: new FormControl(m.nom),
          prenom: new FormControl(m.prenom),
          email: new FormControl(m.email),
          dateNaissance: new FormControl(this.formatDateForInput(m.dateNaissance)),
          photo: new FormControl(m.photo),
          cv: new FormControl(m.cv),
          grade: new FormControl(m.grade || null),
          etablissement: new FormControl(m.etablissement || null),
          diplome: new FormControl(m.diplome || null),
          dateInscription: new FormControl(this.formatDateForInput(m.dateInscription)),
          encadrantId: new FormControl(m.encadrant ? m.encadrant.id : null)
        })
      })
    }
    else{
      this.isUpdateMode = false;
      this.form = new FormGroup({
        type: new FormControl(null),
        cin: new FormControl(null),
        nom: new FormControl(null),
        prenom: new FormControl(null),
        email: new FormControl(null),
        dateNaissance: new FormControl(null),
        photo: new FormControl(null),
        cv: new FormControl(null),
        grade: new FormControl(null),
        etablissement: new FormControl(null),
        diplome: new FormControl(null),
        dateInscription: new FormControl(null)
      })
    }
  }

  onTypeChange(){
    this.form.patchValue({
      grade: null,
      etablissement: null,
      diplome: null,
      dateInscription: null
    })
  }
  
  sub(){
    const idCourant = this.activatedRoute.snapshot.params['id']
    const type = this.form.value.type
    
    const membreData = { ...this.form.value };
    delete membreData.type;
    
    if(idCourant){
      if(type === 'etd'){
        const encadrantId = this.form.value.encadrantId;
        if(encadrantId === null){
          delete membreData.encadrantId;
          this.MS.updateEtudiant(idCourant, membreData).subscribe(()=>{
            this.router.navigate(['member'])
          })
        }
      }
      else if(type === 'enc'){
        this.MS.updateEnseignant(idCourant, membreData).subscribe(()=>{
          this.router.navigate(['member'])
        })
      }
    }
    else{
      if(type === 'etd'){
        this.MS.AddEtudiant(membreData).subscribe(()=>{
          this.router.navigate(['member'])
        })
      }
      else if(type === 'enc'){
        this.MS.AddEnseignant(membreData).subscribe(()=>{
          this.router.navigate(['member'])
        })
      }
    }
  }
}