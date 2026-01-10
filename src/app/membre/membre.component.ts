import { Component, OnInit, ɵɵqueryRefresh } from '@angular/core';
import { MembreService } from '../../services/membre.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { Membre } from 'src/models/Membre';


@Component({
  selector: 'app-membre',
  templateUrl: './membre.component.html',
  styleUrls: ['./membre.component.css'],
})
export class MembreComponent implements OnInit {
  dataSource: any[] = [];
  filteredData: any[] = [];
  displayedColumns: string[] = ['ID', 'CIN', 'Nom', 'Prenom', 'Email', 'DateNaissance', 'Type', 'ChampsSpecifiques', 'Photo', 'CV', 'Actions'];
  
  searchNom: string = '';
  searchEmail: string = '';
  searchCin: string = '';
  filterType: string = '';

  constructor(private MS: MembreService, private dialog:MatDialog) {}
  
 ngOnInit() {
    this.MS.getAllMembres().subscribe((data) => {
      this.dataSource = data;
      this.filteredData = [...data];

    });
  }

  applyFilters() {
    this.filteredData = this.dataSource.filter(membre => {
      const matchNom = this.searchNom ? membre.nom.toLowerCase().includes(this.searchNom.toLowerCase()) : true;
      const matchEmail = this.searchEmail ? membre.email.toLowerCase().includes(this.searchEmail.toLowerCase()) : true;
      const matchCin = this.searchCin ? membre.cin.includes(this.searchCin) : true;
      const matchType = this.filterType ? membre.type === this.filterType : true;
      
      return matchNom && matchEmail && matchCin && matchType;
    });
  }
  


  delete(id:number){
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
            this.MS.getAllMembres().subscribe((res)=>{
              this.dataSource=res
            })
        })
      }
    });
    
  }
}
