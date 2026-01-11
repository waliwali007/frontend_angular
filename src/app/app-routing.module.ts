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
// l'ordre intervient il faut que ** soit en bas
const routes: Routes = [

  {
    path: '', 
    component: LoginComponent
  },
  
  {
    path: 'create', 
    pathMatch:'full',
    component: MembreFormComponent
  },

   {
    path: 'affecter-encadrent', 
    pathMatch:'full',
    component: AffecterEncadrentDialogComponent
  },

  {
    path: 'member', 
    component: MembreComponent
  },
  {
    path: 'events', 
    component: EvenementComponent
  },
  {
    path: 'dashboard', 
    component: DashboardComponent
  },
  {
    path: 'tools', 
    component: OutilComponent
  },
  {
    path: 'publications', 
    component: PublicationComponent
  },
  {
    path: ':id', // contenu dynamique bin les page front , men api rest n7ot $
    component: MembreFormComponent
  },
  {
    path: 'affecter-element/:id', // contenu dynamique bin les page front , men api rest n7ot $
    component: AffecterElementComponent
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
