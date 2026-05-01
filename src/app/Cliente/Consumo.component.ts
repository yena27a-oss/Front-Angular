import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Consumo } from '../Models/Consumo.model';
import { ConsumoService } from '../Services/Consumo.service';

@Component({
    selector: 'app-consumo',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './Consumo.component.html',
    styleUrl: './Consumo.component.scss'
})
export class ConsumoComponent implements OnInit {

    consumos: Consumo[] = [];
    nuevoConsumo: Consumo = {idMedidor: 0, lecturaActual: 0, periodo: ''};

    constructor(private consumoService: ConsumoService) {}

    ngOnInit(): void {
        this.obtenerConsumos();
    }

    obtenerConsumos() {
        this.consumoService.listar().subscribe(data => {
            this.consumos = data;
        });
    }

    guardar() {
        this.consumoService.crear(this.nuevoConsumo).subscribe(res => {
            alert('Registro de consumo guardado con exito');
            this.obtenerConsumos();
            this.limpiarForm();
        });
    }

    eliminar(id: number) {
    if(confirm('¿Desea eliminar este registro?')) {
      this.consumoService.eliminar(id).subscribe(() => {
        this.obtenerConsumos();
      });
    }
  }

  limpiarForm() {
    this.nuevoConsumo = { idMedidor: 0, lecturaActual: 0, periodo: '' };
  }
}