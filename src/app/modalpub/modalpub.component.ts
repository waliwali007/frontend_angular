import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PublicationService } from 'src/services/publication.service';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-modalpub',
  templateUrl: './modalpub.component.html',
  styleUrls: ['./modalpub.component.css']
})
export class ModalpubComponent {
  form !: FormGroup
      constructor(public dialogRef: MatDialogRef<ModalpubComponent>,
        @Inject(MAT_DIALOG_DATA) data:any, //data contient que c'est a ete envoyer a la boite : Permet de passer des données du composant parent vers le dialog
        private PS:PublicationService)
      {
        if(data){
          this.PS.getPublicationById(data).subscribe((publication)=>{
            this.form = new FormGroup({
              type: new FormControl(publication.type),
              titre: new FormControl(publication.titre),
              lien: new FormControl(publication.lien),
              date: new FormControl(this.formatDateForInput(publication.date)),
              sourcePDF: new FormControl(publication.sourcePDF),
            })
          })
        }
        else{
          this.form= new  FormGroup({
              type: new FormControl(null),
              titre: new FormControl(null),
              lien: new FormControl(null),
              date: new FormControl(null),
              sourcePDF: new FormControl(null),
        })
        }
      }
  
    formatDateForInput(date: any): string | null {
      if (!date) return null;
      const d = new Date(date);
      return d.toISOString().split('T')[0];
    }
  
    save() {
      this.dialogRef.close(this.form.value); // Ferme le dialog et retourne une valeur au composant parent
    }
  
    close() {
      this.dialogRef.close();
    }
}
