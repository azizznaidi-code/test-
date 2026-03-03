import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Jardin } from '../models/jardin';

@Injectable({
  providedIn: 'root'
})
export class JardinService {
  private apiUrl = 'http://localhost:3000/jardins';
  private jardinsSubject = new BehaviorSubject<Jardin[]>([]);
  public jardins$ = this.jardinsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadJardins();
  }

  // Charger tous les jardins au démarrage
  private loadJardins(): void {
    this.getJardins().subscribe(
      jardins => this.jardinsSubject.next(jardins),
      error => console.error('Erreur lors du chargement des jardins:', error)
    );
  }

  // READ - Récupérer tous les jardins
  getJardins(): Observable<Jardin[]> {
    return this.http.get<Jardin[]>(this.apiUrl).pipe(
      map(jardins => 
        jardins.map(jardin => ({
          ...jardin,
          dateentretien: new Date(jardin.dateentretien)
        }))
      )
    );
  }

  // READ - Récupérer un jardin par ID
  getJardinById(id: string): Observable<Jardin> {
    return this.http.get<Jardin>(`${this.apiUrl}/${id}`).pipe(
      map(jardin => ({
        ...jardin,
        dateentretien: new Date(jardin.dateentretien)
      }))
    );
  }

  // CREATE - Ajouter un nouveau jardin
  addJardin(jardin: Omit<Jardin, 'id'>): Observable<Jardin> {
    const payload = {
      ...jardin,
      dateentretien: jardin.dateentretien instanceof Date 
        ? jardin.dateentretien.toISOString().split('T')[0]
        : jardin.dateentretien
    };
    return this.http.post<Jardin>(this.apiUrl, payload);
  }

  // UPDATE - Modifier un jardin existant
  updateJardin(id: string, jardinData: Omit<Jardin, 'id'>): Observable<Jardin> {
    const payload = {
      ...jardinData,
      dateentretien: jardinData.dateentretien instanceof Date 
        ? jardinData.dateentretien.toISOString().split('T')[0]
        : jardinData.dateentretien
    };
    return this.http.put<Jardin>(`${this.apiUrl}/${id}`, payload);
  }

  // DELETE - Supprimer un jardin
  deleteJardin(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Valider l'adresse (minimum 5 caractères)
  validateAdresse(adresse: string): boolean {
    return adresse.length >= 5;
  }

  // Valider la surface (positive et minimum 50)
  validateSurface(surface: number): boolean {
    return surface > 0 && surface >= 50;
  }
}
