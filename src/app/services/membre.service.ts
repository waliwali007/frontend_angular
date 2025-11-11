import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { Membre } from '../models/Membre';

@Injectable({
  providedIn: 'root'
})
export class MembreService {

  constructor(private httpClient:HttpClient) { }

  //CRUD sur les membres
  GetAllMembres(): Observable<any[]>{ //observable<notification>
    return this.httpClient.get<any[]> ('http://localhost:3000/members')
  }
  AddMembre(membre: Membre): Observable<void>{ //observable<notification>
    return this.httpClient.post<void> ('http://localhost:3000/members', membre)
  }
  deleteMembre(id: String): Observable<void>{ //observable<notification>
    return this.httpClient.delete<void> (`http://localhost:3000/members/${id}`)
  }
}
