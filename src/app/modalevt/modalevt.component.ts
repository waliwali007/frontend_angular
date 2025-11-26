import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-modalevt',
  templateUrl: './modalevt.component.html',
  styleUrls: ['./modalevt.component.css']
})
export class ModalevtComponent {
  form !: FormGroup
  constructor(public dialogRef: MatDialogRef<ModalevtComponent>){
    this.form= new  FormGroup({
      titre: new FormControl(null),
      dateDebut: new FormControl(null),
      dateFin: new FormControl(null),
      lieu: new FormControl(null),
    })
  }

  save() {
    this.dialogRef.close(this.form.value);
  }

  close() {
    this.dialogRef.close();
  }
}
