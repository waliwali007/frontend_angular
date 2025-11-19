import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-template',
  templateUrl: './template.component.html',
  styleUrls: ['./template.component.css']
})
export class TemplateComponent {
  //Injection de dependance
  constructor(private as: AuthService, private router: Router){

  }

  logout(){
    this.as.signOut().then(() =>{
      this.router.navigate(['/']);
    })
  }
}
