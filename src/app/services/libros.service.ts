//signal es nuestra caja reactiva que va a guardar nuestros valores cuando estos cambien
// angular va a actualizar automaticamente todo lo que depende de el
import { Injectable, signal } from '@angular/core';

//usamos interface porque es un molde que define la forma de un objeto
// mo va a  crear nada  solo definira lo que libro debe tener
export interface Libro {
  id: number;
  titulo: string;
  genero: string;
  categoria: string;
  imagenUrl: string;
}
//providedIn: 'root' para que sea una sola instancia cualquiers que lo consuma
// va a recibir el mismo objeto m angular lo va a crear solo
@Injectable({ providedIn: 'root' })
export class LibrosService {
  // VA A ESTAR COMO ESTA LISTA
  libros = signal<Libro[]>([
    { id: 1, titulo: 'CIEN AÑOS DE SOLEDAD', genero: 'Realismo mágico', categoria: 'Novela', imagenUrl: 'https://covers.openlibrary.org/b/isbn/9780307474728-L.jpg' },
    { id: 2, titulo: 'EL PRINCIPIITO', genero: 'Fantasía', categoria: 'Literatura infantil', imagenUrl: 'https://covers.openlibrary.org/b/isbn/9780156013987-L.jpg' },
    { id: 3, titulo: 'DON QUIJOTE DE LA MANCHA', genero: 'Aventura', categoria: 'Clásico', imagenUrl: 'https://covers.openlibrary.org/b/isbn/9780060934347-L.jpg' }
  ]);
  // EMPIEZA EN 4 POR DEFECTO PORQUE YA HEMOS AGREGADO LIBROS ANTERIORMENTE PA PROBAR
  private nextId = 4;
  //CREAMOS NUESTRO METODO AGREGAR LIBRO QUE RECIBIR UN TITULO TIPO STRING
  agregarLibro(titulo: string, genero: string, categoria: string) {
    // agregamos con update de Signal
    this.libros.update(lista => [...lista, { id: this.nextId++, titulo, genero, categoria, imagenUrl: 'OIP.jpg' }]);
    // .update toma nuestro valor actual lo tranform y devuevlve el nuevo valor
    // ... propogacion = desempaquetamos nuestra lista
  }

  editarLibro(id: number, titulo: string, genero: string, categoria: string) {
    this.libros.update(lista => lista.map(libro =>
      libro.id === id ? { ...libro, titulo, genero, categoria } : libro
    ));
  }

  // POR ID DE TIPO NUMERO
  eliminarLibro(id: number) {
    // filter va recorre la lista y se quedara con los que no tengan esa id dada
    this.libros.update(lista => lista.filter(l => l.id !== id));
  }
  // RESETA LOS LIBROS CUANDO SE CARGANGUE
  resetearLibros() {
    this.nextId = 4;
    this.libros.set([
      { id: 1, titulo: 'CIEN AÑOS DE SOLEDAD', genero: 'Realismo mágico', categoria: 'Novela', imagenUrl: 'https://covers.openlibrary.org/b/isbn/9780307474728-L.jpg' },
      { id: 2, titulo: 'EL PRINCIPIITO', genero: 'Fantasía', categoria: 'Literatura infantil', imagenUrl: 'https://covers.openlibrary.org/b/isbn/9780156013987-L.jpg' },
      { id: 3, titulo: 'DON QUIJOTE DE LA MANCHA', genero: 'Aventura', categoria: 'Clásico', imagenUrl: 'https://covers.openlibrary.org/b/isbn/9780060934347-L.jpg' }
    ]);
  }
}
