import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly claveSesion = 'bibliolink-sesion';
  private readonly claveAdmin = 'bibliolink-admin';

  estaAutenticado = signal(this.leerEstado(this.claveSesion));
  esAdmin = signal(this.leerEstado(this.claveAdmin));

  iniciarSesion(esAdmin: boolean) {
    this.estaAutenticado.set(true);
    this.esAdmin.set(esAdmin);
    this.guardarEstado(this.claveSesion, true);
    this.guardarEstado(this.claveAdmin, esAdmin);
  }

  cerrarSesion() {
    this.estaAutenticado.set(false);
    this.esAdmin.set(false);
    this.eliminarEstado(this.claveSesion);
    this.eliminarEstado(this.claveAdmin);
  }

  private leerEstado(clave: string) {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(clave) === 'true';
  }

  private guardarEstado(clave: string, valor: boolean) {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(clave, String(valor));
    }
  }

  private eliminarEstado(clave: string) {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem(clave);
    }
  }
}
