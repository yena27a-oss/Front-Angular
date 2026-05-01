import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Operador } from '../Models/Operador.model';

@Injectable({ providedIn: 'root' })
export class OperadorService {
    private url = 'http://localhost:8080/api/operadores';

    constructor(private http: HttpClient) {}

    listar() {
        return this.http.get<Operador[]>(this.url);
    }

    crear(operador: Operador) {
        return this.http.post<Operador>(this.url, operador);
    }

    eliminar(id: number) {
        return this.http.delete(`${this.url}/${id}`);
    }
}