import { Component, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Publication } from 'src/models/Publication';
import { PublicationService } from 'src/services/publication.service';
import { ModalpubComponent } from '../modalpub/modalpub.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-publication',
  templateUrl: './publication.component.html',
  styleUrls: ['./publication.component.css']
})
export class PublicationComponent {
  displayedColumns: String[] = ['ID', 'Type', 'Titre', 'Lien', 'Date', 'SourcePDF', 'Actions'];
      dataSource!: MatTableDataSource<Publication>;
    
      @ViewChild(MatPaginator) paginator!: MatPaginator; //! pour initialiser
      @ViewChild(MatSort) sort!: MatSort; // decorateur 
    
      constructor(private PS:PublicationService, private dialog:MatDialog){ //hna 7atina fl constructeur wl far9 binha w bin ngoninit enno ngoninit asra3 f load
        this.PS.getAllPublications().subscribe((data)=>{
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
        let dialogREF = this.dialog.open(ModalpubComponent)
        dialogREF.afterClosed().subscribe((publicationRecupere)=>{
          if(publicationRecupere){
            this.PS.savePublication(publicationRecupere).subscribe(()=>{
              this.PS.getAllPublications().subscribe((data)=>{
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
        let dialogREF = this.dialog.open(ModalpubComponent, dialogConfig)
        dialogREF.afterClosed().subscribe((resForm)=>{
          if(resForm){
            this.PS.updatePublication(Number(id), resForm).subscribe(()=>{
              this.PS.getAllPublications().subscribe((data)=>{
                this.dataSource = new MatTableDataSource(data);
              })
            })
          }
        })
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
              this.PS.deletePublication(id).subscribe(() => {
                  //lazemni naamel refresh donc n3ayto l get
                  this.PS.getAllPublications().subscribe((data)=>{
                    this.dataSource = new MatTableDataSource(data);
                  })
              })
            }
          });
          
        }
}
