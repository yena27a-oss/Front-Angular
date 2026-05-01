import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Administrador } from '../Models/Administrador.model';

@Injectable({ providedIn: 'root' })
export class AdministradorService {
    // Asegúrate de que esta URL sea la que definiste en tu @RequestMapping del Controller en Java
    private url = 'http://localhost:8080/api/administradores'; 

    constructor(private http: HttpClient) {}

    getAdministradores() {
        return this.http.get<Administrador[]>(this.url);
    }

    postAdministrador(admin: Administrador) {
        return this.http.post<Administrador>(this.url, admin);
    }

    deleteAdministrador(id: number) {
        return this.http.delete(`${this.url}/${id}`);
    }
}