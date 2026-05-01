import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly navLinks = [
    { label: 'Inicio', router: '/home'},
    { label: 'Clientes', router: '/clientes'},
    { label: 'Medidores', router: '/medidores'},
    { label: 'Consumos', router: '/consumos'}
  ];

  readonly currentYear = new Date().getFullYear();
}
