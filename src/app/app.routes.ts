import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ClienteComponent } from './Cliente/Cliente.component';
import { MedidorComponent } from './Cliente/Medidor.component';
import { ConsumoComponent } from './Cliente/Consumo.component';
import { AdministradorComponent } from './Cliente/Administrador.component';
import { OperadorComponent } from './Cliente/Operador.component';
import { PresidenteComponent } from './Cliente/Presidente.component';
import { LecturaComponent } from './Cliente/Lectura.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'clientes', component: ClienteComponent },
    { path: 'medidores', component: MedidorComponent },
    { path: 'consumo', component: ConsumoComponent },
    { path: 'administradores', component: AdministradorComponent },
    { path: 'operador', component: OperadorComponent },
    { path: 'presidente', component: PresidenteComponent },
    { path: 'lectura', component: LecturaComponent },
    
    { path: '**', redirectTo: 'home' }
];

