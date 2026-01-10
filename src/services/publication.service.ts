import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Publication } from 'src/models/Publication';

@Injectable({
  providedIn: 'root'
})
export class PublicationService {

  constructor(private httpClient: HttpClient) { }
    getAllPublications(): Observable<Publication[]>{
        return this.httpClient.get<any>('http://localhost:9000/PUBLICATIONMS/publications').pipe(
          map(response => {
            if (response._embedded && response._embedded.publications) {
              return response._embedded.publications;
            }
            return response;
          })
        );
      }
    
      savePublication(publication: Publication): Observable<void>{ //observable<notification>
        return this.httpClient.post<void> ('http://localhost:9000/PUBLICATIONMS/publications',publication)
      }
      getPublicationById(id: number): Observable<Publication>{ //observable<notification>
          return this.httpClient.get<Publication> (`http://localhost:9000/PUBLICATIONMS/publications/${id}`)
      }
      updatePublication(id: number, publication: Publication): Observable<void>{ //observable<notification>
          return this.httpClient.put<void> (`http://localhost:9000/PUBLICATIONMS/publications/${id}`, publication)
      }
      deletePublication(id: number): Observable<Publication>{ //observable<notification>
          return this.httpClient.delete<Publication> (`http://localhost:9000/PUBLICATIONMS/publications/${id}`)
      }
}
