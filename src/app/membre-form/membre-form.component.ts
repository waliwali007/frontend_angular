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
   //Injection de dependances : mecanisme qui permet au component d'utiliser le service
  constructor(private MS:MembreService, private router:Router, private activatedRoute:ActivatedRoute){} //taatik la route active
  // declaration de form
  form!: FormGroup
  //initialisation de form 
  ngOnInit(){
    //1) recuperer la route actif : yaamelha image b snapshot baad yfragmentiha
    const idCourant = this.activatedRoute.snapshot.params['id']
    //2) chercher id

    //3) si id existe => getMembreById (id)
    if(idCourant){
      this.MS.getMembreById(idCourant).subscribe((m)=>{
        this.form = new FormGroup({
          cin: new FormControl(m.cin),
          name: new FormControl(m.name),
          type: new FormControl(m.type),
          cv: new FormControl(m.cv),
          createdDate: new FormControl(m.createdDate),
        })
      })
    }
    //else je suis dans create
    else{
      this.form = new FormGroup({
        cin: new FormControl(null),
        name: new FormControl(null),
        type: new FormControl(null),
        cv: new FormControl(null),
        createdDate: new FormControl(null),
      })
    }
  }
  //recuperation de donnees
  sub(){
    //1) recuperer la route actif : yaamelha image b snapshot baad yfragmentiha
    const idCourant = this.activatedRoute.snapshot.params['id']
    //2) chercher id
    //3) si id existe => modifier membre (id)
    if(idCourant){
      this.MS.updateMembre(idCourant, this.form.value).subscribe(()=>{
        this.router.navigate([''])
      })
    }
    //else naamel add membre
    else{
      this.MS.AddMembre(this.form.value).subscribe(()=>{
      this.router.navigate([''])
    }) // 3ana void m9abla l observer
    }
  }
}
