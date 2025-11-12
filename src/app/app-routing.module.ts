import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MembreFormComponent } from './membre-form/membre-form.component';
import { MembreComponent } from './membre/membre.component';
// l'ordre intervient il faut que ** soit en bas
const routes: Routes = [
  {
    path: 'create', 
    pathMatch:'full',
    component: MembreFormComponent
  },

  {
    path: '', 
    component: MembreComponent
  },
  {
    path: ':id', // contenu dynamique bin les page front , men api rest n7ot $
    component: MembreFormComponent
  },
  {
    path: '**',
    component: MembreComponent
  }

  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
