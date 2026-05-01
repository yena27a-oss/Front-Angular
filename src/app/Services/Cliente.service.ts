import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente} from '../Models/Cliente.model';
import { environment } from '../../Environments/environments';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
    private baseUrl= `${environment.apiUrl}/clientes`;
    constructor(private http: HttpClient) { }
    listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.baseUrl);
    }
    obtenerPorId(id: number): Observable<Cliente>{
    return this.http.get<Cliente>(`${this.baseUrl}/${id}`);
    }
    
    buscarporIdCedula(cedula: string): Observable<Cliente>{
    return this.http.get<Cliente>(`${this.baseUrl}/cedula`, { 
        params: { cedula } 
    });
}
    crear(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.baseUrl, cliente);
    }

    actualizar(id: number, cliente: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.baseUrl}/${id}`, cliente);
    }

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }
}


