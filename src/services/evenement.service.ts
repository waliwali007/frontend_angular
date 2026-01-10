import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Evenement } from 'src/models/Evenement';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {

  constructor(private httpClient:HttpClient) { }

  GetAllEvents(): Observable<Evenement[]>{
    return this.httpClient.get<any>('http://localhost:9000/EVENEMENTMS/evenements').pipe(
      map(response => {
        if (response._embedded && response._embedded.evenements) {
          return response._embedded.evenements;
        }
        return response;
      })
    );
  }

  saveEvenement(evenement: Evenement): Observable<void>{ //observable<notification>
    return this.httpClient.post<void> ('http://localhost:9000/EVENEMENTMS/evenements',evenement)
  }
  getEvenementById(id: number): Observable<Evenement>{ //observable<notification>
      return this.httpClient.get<Evenement> (`http://localhost:9000/EVENEMENTMS/evenements/${id}`)
  }
  updateEvenement(id: number, evenement: Evenement): Observable<void>{ //observable<notification>
      return this.httpClient.put<void> (`http://localhost:9000/EVENEMENTMS/evenements/${id}`, evenement)
  }
  deleteEvenement(id: number): Observable<Evenement>{ //observable<notification>
      return this.httpClient.delete<Evenement> (`http://localhost:9000/EVENEMENTMS/evenements/${id}`)
  }
}