import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MembreService } from '../services/membre.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-membre-form',
  templateUrl: './membre-form.component.html',
  styleUrls: ['./membre-form.component.css']
})
export class MembreFormComponent implements OnInit{
   //Injection de dependances : mecanisme qui permet au component d'utiliser le service
  constructor(private MS:MembreService, private router:Router){}
  // declaration de form
  form!: FormGroup
  //initialisation de form 
  ngOnInit(){
    this.form = new FormGroup({
      cin: new FormControl(null),
      name: new FormControl(null),
      type: new FormControl(null),
      cv: new FormControl(null),
      createdDate: new FormControl(null),
    })
  }
  //recuperation de donnees
  sub(){
    // console.log(this.form.value)
    this.MS.AddMembre(this.form.value).subscribe(()=>{
      this.router.navigate([''])
    }) // 3ana void m9abla l observer
  }
}
