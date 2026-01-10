import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { OutilService } from 'src/services/outil.service';

@Component({
  selector: 'app-modaloutil',
  templateUrl: './modaloutil.component.html',
  styleUrls: ['./modaloutil.component.css']
})
export class ModaloutilComponent {
  form !: FormGroup
    constructor(public dialogRef: MatDialogRef<ModaloutilComponent>,
      @Inject(MAT_DIALOG_DATA) data:any, //data contient que c'est a ete envoyer a la boite
      private OS:OutilService)
    {
      if(data){
        this.OS.getOutilById(data).subscribe((outil)=>{
          this.form = new FormGroup({
            date: new FormControl(this.formatDateForInput(outil.date)),
            source: new FormControl(outil.source),
          })
        })
      }
      else{
        this.form= new  FormGroup({
            date: new FormControl(null),
            source: new FormControl(null),
      })
      }
    }

  formatDateForInput(date: any): string | null {
    if (!date) return null;
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }

  save() {
    this.dialogRef.close(this.form.value);
  }

  close() {
    this.dialogRef.close();
  }
}
