import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Lectura } from '../Models/Lectura.model';

@Injectable({ providedIn: 'root' })
export class LecturaService {
    private url = 'http://localhost:8080/api/lecturas';

    constructor(private http: HttpClient) {}

    listar() {
        return this.http.get<Lectura[]>(this.url);
    }

    crear(lectura: Lectura) {
        return this.http.post<Lectura>(this.url, lectura);
    }
    
    // Filtro útil para el Presidente
    buscarPorMedidor(idMedidor: number) {
        return this.http.get<Lectura[]>(`${this.url}/medidor/${idMedidor}`);
    }
}