import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MembreService {

  constructor(private httpClient:HttpClient) { }

  //CRUD sur les membres
  GetAllMembres(): Observable<any[]>{ //observable<notification>
    return this.httpClient.get<any[]> ('http://localhost:3000/members')
  }
}
