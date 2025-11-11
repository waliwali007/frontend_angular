import { Component, OnInit, ɵɵqueryRefresh } from '@angular/core';
import { MembreService } from '../services/membre.service';


@Component({
  selector: 'app-membre',
  templateUrl: './membre.component.html',
  styleUrls: ['./membre.component.css'],
})
export class MembreComponent implements OnInit {
  //Injection de dependances : mecanisme qui permet au component d'utiliser le service
  constructor(private MS:MembreService){}
  dataSource:any[]= []
  displayedColumns: String[] = ['ID', 'CIN', 'Name', 'Type', 'CV', 'Created At', 'Actions'];
  //Invoquer le service
  //recuperer les donnees et l'enregistrer dans le tableau dataSource
  ngOnInit(){
    this.MS.GetAllMembres().subscribe((res)=>{
      this.dataSource=res
    })
  }

  delete(id:String){
    this.MS.deleteMembre(id).subscribe(() => {
      //lazemni naamel refresh donc n3ayto l get
      this.MS.GetAllMembres().subscribe((res)=>{
      this.dataSource=res
    })
    })
  }
}
