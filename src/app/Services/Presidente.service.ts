import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Presidente } from '../Models/Presidente.model';

@Injectable({ providedIn: 'root' })
export class PresidenteService {
    private url = 'http://localhost:8080/api/presidentes';

    constructor(private http: HttpClient) {}

    listar() {
        return this.http.get<Presidente[]>(this.url);
    }

    crear(presidente: Presidente) {
        return this.http.post<Presidente>(this.url, presidente);
    }

    // Método especial para reportes que solo ve el presidente
    obtenerReporteMensual() {
        return this.http.get(`${this.url}/reportes-financieros`);
    }
}