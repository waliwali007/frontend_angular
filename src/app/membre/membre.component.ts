import { Component, OnInit, ɵɵqueryRefresh } from '@angular/core';
import { MembreService } from '../../services/membre.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';


@Component({
  selector: 'app-membre',
  templateUrl: './membre.component.html',
  styleUrls: ['./membre.component.css'],
})
export class MembreComponent implements OnInit {
  //Injection de dependances : mecanisme qui permet au component d'utiliser le service
  constructor(private MS:MembreService, private dialog:MatDialog){}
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
    //1) lancer la boite 
    let dialogRef = this.dialog.open(ConfirmDialogComponent, {
      height: '200px',
      width: '300px',
    });
    //2) attendre la res de user : on va utiliser le patron observable
    dialogRef.afterClosed().subscribe(result => {
      if (result){ //fl html teb3ath true 5ater
        //3) si click = delete
        this.MS.deleteMembre(id).subscribe(() => {
            //lazemni naamel refresh donc n3ayto l get
            this.MS.GetAllMembres().subscribe((res)=>{
              this.dataSource=res
            })
        })
      }
    });
    
  }
}
