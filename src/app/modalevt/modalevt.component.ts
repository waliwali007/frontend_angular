import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { EvenementService } from 'src/services/evenement.service';

@Component({
  selector: 'app-modalevt',
  templateUrl: './modalevt.component.html',
  styleUrls: ['./modalevt.component.css']
})
export class ModalevtComponent {
  form !: FormGroup
  constructor(public dialogRef: MatDialogRef<ModalevtComponent>,
    @Inject(MAT_DIALOG_DATA) data:any, //data contient que c'est a ete envoyer a la boite
    private es:EvenementService)
  {
    if(data){
      this.es.getEvenementById(data).subscribe((e)=>{
        console.log("hello",e)
        this.form = new FormGroup({
          titre: new FormControl(e.titre),
          dateDebut: new FormControl(e.dateDebut),
          dateFin: new FormControl(e.dateFin),
          lieu: new FormControl(e.lieu),
        })
      })
    }
    else{
      this.form= new  FormGroup({
        titre: new FormControl(null),
        dateDebut: new FormControl(null),
        dateFin: new FormControl(null),
        lieu: new FormControl(null),
    })
    }
  }

  save() {
    this.dialogRef.close(this.form.value);
  }

  close() {
    this.dialogRef.close();
  }
}
