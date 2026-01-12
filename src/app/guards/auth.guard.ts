import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { map } from 'rxjs/operators';
import { AuthService } from 'src/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate() {
    return this.authService.isAuthenticated().pipe(
      map(user => {
        if (user) {
          return true; // ✅ accès autorisé
        } else {
          this.router.navigate(['/login']); // ❌ redirection
          return false;
        }
      })
    );
  }
}
