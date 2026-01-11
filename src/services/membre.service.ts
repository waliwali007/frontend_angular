import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Membre } from '../models/Membre';
import { Publication } from 'src/models/Publication';
import { Outil } from 'src/models/Outil';
import { Evenement } from 'src/models/Evenement';

@Injectable({
  providedIn: 'root'
})
export class MembreService {

  constructor(private httpClient:HttpClient) { }

  //CRUD sur les membres
  getAllMembres(): Observable<Membre[]>{ //observable<notification>
    return this.httpClient.get<Membre[]> ('http://localhost:9000/MEMBERMS/membres')
  }
  AddEtudiant(membre: Membre): Observable<void>{ //observable<notification>
    return this.httpClient.post<void> ('http://localhost:9000/MEMBERMS/membres/etudiants', membre)
  }
  AddEnseignant(membre: Membre): Observable<void>{ //observable<notification>
    return this.httpClient.post<void> ('http://localhost:9000/MEMBERMS/membres/enseignants', membre)
  }
  AddMembre(membre: Membre): Observable<void>{ //observable<notification>
    return this.httpClient.post<void> ('http://localhost:9000/MEMBERMS/membres', membre)
  }
  deleteMembre(id: number): Observable<void>{ //observable<notification>
    return this.httpClient.delete<void> (`http://localhost:9000/MEMBERMS/membres/${id}`)
  }
  getMembreById(id: String): Observable<Membre>{ //observable<notification>
    return this.httpClient.get<Membre> (`http://localhost:9000/MEMBERMS/membres/${id}`)
  }
  updateMembre(id: number, membre: Membre): Observable<void>{ //observable<notification>
    return this.httpClient.put<void> (`http://localhost:9000/MEMBERMS/membres/${id}`, membre)
  }

  updateEtudiant(id: number, membre: Membre): Observable<void> {
    return this.httpClient.put<void>(`http://localhost:9000/MEMBERMS/membres/etudiants/${id}`, membre)
  }

  updateEnseignant(id: number, membre: Membre): Observable<void> {
    return this.httpClient.put<void>(`http://localhost:9000/MEMBERMS/membres/enseignants/${id}`, membre)
  }

  affecterEncadrant(idEtd: number, idEns: number): Observable<void> {
    const params = new HttpParams()
      .set('idEtd', idEtd.toString())
      .set('idEns', idEns.toString());
      
    return this.httpClient.post<void>('http://localhost:9000/MEMBERMS/membres/affecter-etudiant', null, { params });
  }

  affecterPublication(idAuteur:number, idPublication:number): Observable <void> {
    return this.httpClient.post<void>(`http://localhost:9000/MEMBERMS/membres/${idAuteur}/publications/${idPublication}`,null)
  }

  findPublicationsByAuteur(idAuteur:number): Observable <Publication[]> {
    return this.httpClient.get<Publication[]>(`http://localhost:9000/MEMBERMS/membres/${idAuteur}/publications`)
  }

  deletePublicationsDeAuteur(idAuteur:number, idPublication:number): Observable <void> {
    return this.httpClient.delete<void>(`http://localhost:9000/MEMBERMS/membres/${idAuteur}/publications/${idPublication}`)
  }

  affecterOutil(idMembre:number, idOutil:number): Observable <void> {
    return this.httpClient.post<void>(`http://localhost:9000/MEMBERMS/membres/${idMembre}/outils/${idOutil}`,null)
  }

  findOutilByMembre(idMembre:number): Observable <Outil[]> {
    return this.httpClient.get<Outil[]>(`http://localhost:9000/MEMBERMS/membres/${idMembre}/outils`)
  }

  deleteOutilDeMembre(idMembre:number, idOutil:number): Observable <void> {
    return this.httpClient.delete<void>(`http://localhost:9000/MEMBERMS/membres/${idMembre}/outils/${idOutil}`)
  }

  affecterEvenement(idMembre:number, idEvenement:number): Observable <void> {
    return this.httpClient.post<void>(`http://localhost:9000/MEMBERMS/membres/${idMembre}/evenements/${idEvenement}`,null)
  }

  findEvenementByMembre(idMembre:number): Observable <Evenement[]> {
    return this.httpClient.get<Evenement[]>(`http://localhost:9000/MEMBERMS/membres/${idMembre}/evenements`)
  }

  deleteEvenementDeMembre(idMembre:number, idEvenement:number): Observable <void> {
    return this.httpClient.delete<void>(`http://localhost:9000/MEMBERMS/membres/${idMembre}/evenements/${idEvenement}`)
  }

  getFullMembre(idMembre:number): Observable<any[]>{
    return this.httpClient.get<any[]>(`http://localhost:9000/MEMBERMS/membres/fullmember/${idMembre}`)
  }


}
