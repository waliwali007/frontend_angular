import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Evenement } from 'src/models/Evenement';
import { EvenementService } from 'src/services/evenement.service';

@Component({
  selector: 'app-evenement',
  templateUrl: './evenement.component.html',
  styleUrls: ['./evenement.component.css']
})
export class EvenementComponent implements AfterViewInit{
  displayedColumns: String[] = ['ID', 'Type', 'DateDebut', 'DateFin', 'Lieu'];
  dataSource!: MatTableDataSource<Evenement>;

  @ViewChild(MatPaginator) paginator!: MatPaginator; //! pour initialiser
  @ViewChild(MatSort) sort!: MatSort; // decorateur 

  constructor(private es:EvenementService){ //hna 7atina fl constructeur wl far9 binha w bin ngoninit enno ngoninit asra3 f load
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
}
