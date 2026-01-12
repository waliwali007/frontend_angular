import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MembreFormComponent } from './membre-form/membre-form.component';
import { MembreComponent } from './membre/membre.component';
import { LoginComponent } from './login/login.component';
import { EvenementComponent } from './evenement/evenement.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OutilComponent } from './outil/outil.component';
import { AffecterEncadrentDialogComponent } from './affecter-encadrent-dialog/affecter-encadrent-dialog.component';
import { PublicationComponent } from './publication/publication.component';
import { AffecterElementComponent } from './affecter-element/affecter-element.component';
import { AuthGuard } from './guards/auth.guard';
// l'ordre intervient il faut que ** soit en bas
const routes: Routes = [

  {
    path: '', 
    component: LoginComponent
  },
  
  {
    path: 'create', 
    pathMatch:'full',
    component: MembreFormComponent,canActivate: [AuthGuard]
  },

   {
    path: 'affecter-encadrent', 
    pathMatch:'full',
    component: AffecterEncadrentDialogComponent,canActivate: [AuthGuard]
  },

  {
    path: 'member', 
    component: MembreComponent,canActivate: [AuthGuard]
  },
  {
    path: 'events', 
    component: EvenementComponent,canActivate: [AuthGuard]
  },
  {
    path: 'dashboard', 
    component: DashboardComponent,canActivate: [AuthGuard]
  },
  {
    path: 'tools', 
    component: OutilComponent,canActivate: [AuthGuard]
  },
  {
    path: 'publications', 
    component: PublicationComponent,canActivate: [AuthGuard]
  },
  {
    path: ':id', // contenu dynamique bin les page front , men api rest n7ot $
    component: MembreFormComponent,canActivate: [AuthGuard]
  },
  {
    path: 'affecter-element/:id', // contenu dynamique bin les page front , men api rest n7ot $
    component: AffecterElementComponent,canActivate: [AuthGuard]
  },
  {
    path: '**',
    component: LoginComponent
  }

  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
