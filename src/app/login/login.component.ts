import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string=""
  password: string=""
  //injection des dependances
  constructor(private as: AuthService, private router:Router){

  }

  login(){
    //appeler service
    this.as.signInWithEmailAndPassword(this.email,this.password).then(()=>{ //ken t3adet, nemchi l page membres
      this.router.navigate(['/membres'])
    })
  }
}
