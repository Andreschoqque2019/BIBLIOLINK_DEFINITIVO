import { Component, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

import { Navegacion } from '../navegacion/navegacion';

import { Libro, LibrosService } from '../../services/libros.service';

@Component({
  selector: 'app-gestion-libros',
  imports: [FormsModule, CommonModule, Navegacion],
  templateUrl: './gestion-libros.html',
  styleUrl: './gestion-libros.css',
})
export class GestionLibros {
  // FORMA DE DECLARAR VARIABLES LA ESPECIFICA SRINGT NOMREB... Y LA INFERIDAD POR TS NOMBRE = "PEPE"
  librosService = inject(LibrosService);
  nuevoLibro ="";
  nuevoGenero = "";
  nuevaCategoria = "";
  libroAEliminar: { id: number; titulo: string } | null = null;
  libroAEditar: Libro | null = null;
  tituloEditado = "";
  generoEditado = "";
  categoriaEditada = "";
  // AGREGAMOS NUESTROS METODOS
  agregar() {
    const titulo = this.nuevoLibro.trim();
    const genero = this.nuevoGenero.trim();
    const categoria = this.nuevaCategoria.trim();

    if (titulo && genero && categoria) {
      this.librosService.agregarLibro(titulo, genero, categoria);
      this.nuevoLibro ="";
      this.nuevoGenero = "";
      this.nuevaCategoria = "";
    }
  }
  prepararEliminacion(id: number, titulo: string) {
    this.libroAEliminar = { id, titulo };
  }

  prepararEdicion(libro: Libro) {
    this.libroAEditar = libro;
    this.tituloEditado = libro.titulo;
    this.generoEditado = libro.genero;
    this.categoriaEditada = libro.categoria;
  }

  guardarEdicion() {
    const titulo = this.tituloEditado.trim();
    const genero = this.generoEditado.trim();
    const categoria = this.categoriaEditada.trim();

    if (!this.libroAEditar || !titulo || !genero || !categoria) {
      return;
    }

    this.librosService.editarLibro(this.libroAEditar.id, titulo, genero, categoria);
    this.libroAEditar = null;
  }

  usarImagenAlternativa(event: Event) {
    const imagen = event.target as HTMLImageElement;
    imagen.onerror = null;
    imagen.src = 'OIP.jpg';
  }

  eliminar() {
    if (!this.libroAEliminar) {
      return;
    }

    this.librosService.eliminarLibro(this.libroAEliminar.id);
    this.libroAEliminar = null;
  }
  resetear() {
    this.librosService.resetearLibros();
  }
}
