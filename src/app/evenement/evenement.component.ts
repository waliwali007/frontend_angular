import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Evenement } from 'src/models/Evenement';
import { EvenementService } from 'src/services/evenement.service';
import { ModalevtComponent } from '../modalevt/modalevt.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-evenement',
  templateUrl: './evenement.component.html',
  styleUrls: ['./evenement.component.css']
})
export class EvenementComponent implements AfterViewInit{
  displayedColumns: String[] = ['ID', 'Titre', 'DateDebut', 'DateFin', 'Lieu', 'Actions'];
  dataSource!: MatTableDataSource<Evenement>;

  @ViewChild(MatPaginator) paginator!: MatPaginator; //! pour initialiser
  @ViewChild(MatSort) sort!: MatSort; // decorateur 

  constructor(private es:EvenementService, private dialog:MatDialog){ //hna 7atina fl constructeur wl far9 binha w bin ngoninit enno ngoninit asra3 f load
    this.es.GetAllEvents().subscribe((data)=>{
      this.dataSource = new MatTableDataSource(data);
    })
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  open(){
    // lancer la boite 
    let dialogREF = this.dialog.open(ModalevtComponent)
    dialogREF.afterClosed().subscribe((EvtRecupere)=>{
      if(EvtRecupere){
        this.es.saveEvenement(EvtRecupere).subscribe(()=>{
          this.es.GetAllEvents().subscribe((data)=>{
            this.dataSource = new MatTableDataSource(data);
          })
        })
      }
    })
  }
  openEdit(id:string){
    //pour passer l'id comme parametre car on va injecter des valeur dans matdialog
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = id;
    // lancer la boite 
    let dialogREF = this.dialog.open(ModalevtComponent, dialogConfig)
    dialogREF.afterClosed().subscribe((resForm)=>{
      if(resForm){
        this.es.updateEvenement(Number(id), resForm).subscribe(()=>{
          this.es.GetAllEvents().subscribe((data)=>{
            this.dataSource = new MatTableDataSource(data);
          })
        })
      }
    })
  }
    delete(id:number){
      //1) lancer la boite 
      let dialogRef = this.dialog.open(ConfirmDialogComponent, {
        height: '250px',
        width: '400px',
      });
      //2) attendre la res de user : on va utiliser le patron observable
      dialogRef.afterClosed().subscribe(result => {
        if (result){ //fl html teb3ath true 5ater
          //3) si click = delete
          this.es.deleteEvenement(id).subscribe(() => {
              //lazemni naamel refresh donc n3ayto l get
              this.es.GetAllEvents().subscribe((data)=>{
                this.dataSource = new MatTableDataSource(data);
              })
          })
        }
      });
      
    }
}
