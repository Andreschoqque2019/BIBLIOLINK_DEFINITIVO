import { Component, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';

import { Navegacion } from '../navegacion/navegacion';

import { PrestamosService } from '../../services/prestamos.service';

import { LibrosService } from '../../services/libros.service';

@Component({
  selector: 'app-registro-libros',
  imports: [FormsModule, CommonModule, Navegacion], // LO IMPORTAMOS ACA TAMBIEN
  templateUrl: './registro-libros.html',
  styleUrl: './registro-libros.css',
})

// EXPORTAMOS NUESTRA CLASE PARA PODER IMPORTARLA
export class RegistroLibros {
  // DURACION POR DEFECTO QUE VA SER DE 7
  duracion = 7;

  librosService = inject(LibrosService);
  private prestamosService = inject(PrestamosService);
  private router = inject(Router);

  // ARMAMOS NUESTRO OBJETO PA GUARDAR EL PRESTAMO
  prestamo = {
    libro: '',
    dni: '',
    nombre: '',
    apellido: ''
  };

  get fechaDevolucion() {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + this.duracion);
    return fecha;
  }

  prepararRevision() {
    if (!this.prestamo.libro || !this.prestamo.dni.trim() || !this.prestamo.nombre.trim() || !this.prestamo.apellido.trim()) {
      return;
    }

    document.getElementById('abrirRevisionPrestamo')?.click();
  }

  registrarPrestamo() {
    const hoy = new Date();
    const devolucion = new Date(hoy);
    devolucion.setDate(devolucion.getDate() + this.duracion);

    this.prestamosService.agregarPrestamo({
      ...this.prestamo,
      duracion: this.duracion,
      fecha: hoy,
      fechaDevolucion: devolucion
    });

    this.router.navigate(['/mis-prestamos']);
  }
}
