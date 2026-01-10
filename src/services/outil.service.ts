import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Outil } from 'src/models/Outil';

@Injectable({
  providedIn: 'root'
})
export class OutilService {

  constructor(private httpClient: HttpClient) { }
  getAllTools(): Observable<Outil[]>{
      return this.httpClient.get<any>('http://localhost:9000/OUTILMS/outils').pipe(
        map(response => {
          if (response._embedded && response._embedded.outils) {
            return response._embedded.outils;
          }
          return response;
        })
      );
    }
  
    saveOutil(outil: Outil): Observable<void>{ //observable<notification>
      return this.httpClient.post<void> ('http://localhost:9000/OUTILMS/outils',outil)
    }
    getOutilById(id: number): Observable<Outil>{ //observable<notification>
        return this.httpClient.get<Outil> (`http://localhost:9000/OUTILMS/outils/${id}`)
    }
    updateOutil(id: number, outil: Outil): Observable<void>{ //observable<notification>
        return this.httpClient.put<void> (`http://localhost:9000/OUTILMS/outils/${id}`, outil)
    }
    deleteOutil(id: number): Observable<Outil>{ //observable<notification>
        return this.httpClient.delete<Outil> (`http://localhost:9000/OUTILMS/outils/${id}`)
    }
}
