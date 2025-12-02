import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Evenement } from 'src/models/Evenement';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {

  constructor(private httpClient:HttpClient) { }

  GetAllEvents(): Observable<Evenement[]>{ //observable<notification>
    return this.httpClient.get<Evenement[]> ('http://localhost:3000/evenements')
  }

  saveEvenement(evenement: Evenement): Observable<void>{ //observable<notification>
    return this.httpClient.post<void> ('http://localhost:3000/evenements',evenement)
  }
  getEvenementById(id: String): Observable<Evenement>{ //observable<notification>
      return this.httpClient.get<Evenement> (`http://localhost:3000/evenements/${id}`)
  }
  updateEvenement(id: String, evenement: Evenement): Observable<void>{ //observable<notification>
      return this.httpClient.put<void> (`http://localhost:3000/evenements/${id}`, evenement)
  }
}