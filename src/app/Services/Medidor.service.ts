import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { medidor } from '../Models/Medidor.model';

@Injectable({ providedIn: 'root' })
export class MedidorService {
    private url = 'http://localhost:8080/api/medidores';

    constructor(private http: HttpClient) {}

    listar() {
        return this.http.get<medidor[]>(this.url);
    }

    buscarPorSerial(serial: string) {
        return this.http.get<medidor>(`${this.url}/serial/${serial}`);
    }

    actualizar(id: number, medidor: medidor) {
        return this.http.put(`${this.url}/${id}`, medidor);
    }

    crear(medidor: medidor) {
        return this.http.post(this.url, medidor);
    }

    eliminar(id: number) {
        return this.http.delete(`${this.url}/${id}`);
    }
}
