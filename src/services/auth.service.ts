import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
  export class AuthService {

    constructor(private afAuth: AngularFireAuth, private router: Router) {
     
      }

    signInWithEmailAndPassword(email: string, password: string) {
      return this.afAuth.signInWithEmailAndPassword(email, password);
    }

    signOut() {
      return this.afAuth.signOut();
    }

    isAuthenticated(): Observable<any> {
      return this.afAuth.authState; // null si non connecté
    }
  }
