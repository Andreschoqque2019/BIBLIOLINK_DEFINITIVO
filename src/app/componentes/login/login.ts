//inject lo importamos para porque es
//  una funcion que le pide a angular que nos entregue un servicio.
import { Component, inject } from '@angular/core';

// FormsModule nos da ngMode para enlazar (conectados)
// a nuestros inputs de nuestro formulario a las variables
import { FormsModule } from '@angular/forms';

//CommonModule nos  da ngIf , ngFor y el pipe para poder
// mostrar o ocultar nuestros elementos condicionalmente.
import { CommonModule } from '@angular/common';

// PARA MANDAR AL USUARIO A NUESTRO COMPONENTE INICIO O ADMIN SEGUN EL IF
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule], // IMPORTAMOS ACA TAMBIEN
  templateUrl: './login.html',
  styleUrl: './login.css',
})
// EXPORTAMOS NUESTRA CLASE PARA PODER IMPORTARLA

// CREAMOS NUESTRAS VARIABLES DENTRO DE LA CLASE LOGIN
export class Login {
  modo: 'login' | 'registro' | 'admin' = 'login';
  nombre: string="";
  correo:string = "";
  contrasena:string = "";
  mensajeError:string = "";
  // HACEMOS INYECCION DE DEPENDENCIAS
  private router = inject(Router);
  private authService = inject(AuthService);

  get esRegistro() {
    return this.modo === 'registro';
  }

  get esAdmin() {
    return this.modo === 'admin';
  }

  cambiarModo(modo: 'login' | 'registro' | 'admin') {
    this.modo = modo;
    this.nombre = "";
    this.correo = "";
    this.contrasena = "";
    this.mensajeError = "";
  }
  // CREAMOS NUESTRO METODO CUANDO EL USUARIO SE REGISTRE O INCIE SESION
  Irinicio() {
    // NUESTRA VARIABLE DE MENSAJE DE ERROR PA MOSTRAR
    this.mensajeError = "";
    // NUESTRAS CONDICIONALES ANIDACION DE IF ( UN IF DENTRO DE OTRO)
    // SI ES REGISTRO EJECUT ESTE BLOQUE
    if (this.esAdmin) {
      if (this.correo.trim() !== "admin@bibliolink.com" || this.contrasena !== "admin123") {
        this.mensajeError = "El correo o la contraseña de administrador no son correctos.";
        return;
      }

      this.authService.iniciarSesion(true);
      this.router.navigate(['/administracion']);
      return;
    }

    if (this.esRegistro) {
      // SI CONTRASEÑA Y CORRE Y NOMBRE TAN VACIOS
      if(this.contrasena.trim() === "" || this.correo.trim()==="" || this.nombre.trim()===""){
          //.trim() es una funcion que usamos para eliminar los espacios en blanco del string que nos pase
          this.mensajeError = "Completa todos los campos para crear tu cuenta";
          return;
      } // ELSE IF= SI NO SE CUMPLE EL IF
    }else if (this.contrasena.trim() === "" || this.correo.trim()===""){
      //.trim() es una funcion que usamos para eliminar los espacios en blanco del string que nos pase
      this.mensajeError = "Ingresa tu correo y contraseña para continuar.";
      return;
    }
    if (!this.correo.includes("@")) {
      //.includes() es una funcion que usamos pa verificar si un string contiene nuestro "@" en especifico.
      this.mensajeError = "Ingresa un correo electrónico válido.";
      return;
    }
    this.authService.iniciarSesion(false);
    this.router.navigate(['/inicio']);
  }
}
