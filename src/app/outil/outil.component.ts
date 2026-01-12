import { Component, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Outil } from 'src/models/Outil';
import { OutilService } from 'src/services/outil.service';
import { ModaloutilComponent } from '../modaloutil/modaloutil.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-outil',
  templateUrl: './outil.component.html',
  styleUrls: ['./outil.component.css']
})
export class OutilComponent {
  displayedColumns: String[] = ['ID', 'Date', 'Source', 'Actions'];
    dataSource!: MatTableDataSource<Outil>;
  
    @ViewChild(MatPaginator) paginator!: MatPaginator; //! pour initialiser
    @ViewChild(MatSort) sort!: MatSort; // decorateur 
  
    constructor(private OS:OutilService, private dialog:MatDialog){ //hna 7atina fl constructeur wl far9 binha w bin ngoninit enno ngoninit asra3 f load
      this.OS.getAllTools().subscribe((data)=>{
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
      let dialogREF = this.dialog.open(ModaloutilComponent)
      dialogREF.afterClosed().subscribe((outilRecupere)=>{
        if(outilRecupere){
          this.OS.saveOutil(outilRecupere).subscribe(()=>{
            this.OS.getAllTools().subscribe((data)=>{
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
      let dialogREF = this.dialog.open(ModaloutilComponent, dialogConfig)
      dialogREF.afterClosed().subscribe((resForm)=>{
        if(resForm){
          this.OS.updateOutil(Number(id), resForm).subscribe(()=>{
            this.OS.getAllTools().subscribe((data)=>{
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
            this.OS.deleteOutil(id).subscribe(() => {
                //lazemni naamel refresh donc n3ayto l get
                this.OS.getAllTools().subscribe((data)=>{
                  this.dataSource = new MatTableDataSource(data);
                })
            })
          }
        });
        
      }
}
