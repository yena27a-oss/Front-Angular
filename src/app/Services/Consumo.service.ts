import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Consumo} from '../Models/Consumo.model'; //Asegurate de tenereste modelo creado

@Injectable({ providedIn: 'root' })
export class ConsumoService {
    //La URL apunta a tu contolador de consumos en Spring Boot
    private url = 'http://localhost:8080/api/consumos';

    constructor(private http: HttpClient) {}

    // Lista todos los registros de consumo
    listar() {
        return this.http.get<Consumo[]>(this.url);
    }

    // Busca un consumo especifico por ID
    obtenerPorId(id: number) {
        return this.http.get<Consumo>(`${this.url}/${id}`);
    }

    // Actualizar un registro de consumo existente
    actualizar(id: number, consumo: Consumo) {
        return this.http.put(`${this.url}/${id}`, consumo);
    }

    // Crear un nuevo registro de consumo (persistente)
    crear(consumo: Consumo) {
        return this.http.post(this.url, consumo);
    }

    // Eliminar un registro de consumo
    eliminar(id: number) {
        return this.http.delete(`${this.url}/${id}`);
    }
}

