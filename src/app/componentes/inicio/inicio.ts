import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Navegacion } from '../navegacion/navegacion';
import { Libro, LibrosService } from '../../services/libros.service';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule, Navegacion, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  librosService = inject(LibrosService);
  libroSeleccionado: Libro | null = null;

  seleccionarLibro(libro: Libro) {
    this.libroSeleccionado = libro;
  }

  usarImagenAlternativa(event: Event) {
    const imagen = event.target as HTMLImageElement;
    imagen.onerror = null;
    imagen.src = 'OIP.jpg';
  }

  descripcionLibro(libro: Libro) {
    const descripciones: Record<number, string> = {
      1: 'UNA HISTORIA QUE NARRA LAS AVENTURAS DE LA FAMILIA BUENDIA',
      2: 'UN RELATO QUE EXPLORA LA AMISTAD DE UN PRINCIPE',
      3: 'LA AVENTURA DE UN CABALLERO QUE LUCHABA CONTRA MOLINOS DE VIENTO',
    };

    return descripciones[libro.id] ?? 'Una nueva historia espera encontrarse con su próximo lector.';
  }
}
