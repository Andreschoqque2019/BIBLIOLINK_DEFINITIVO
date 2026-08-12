import { Routes } from '@angular/router';

import { Inicio } from './componentes/inicio/inicio';

import { RegistroLibros } from './componentes/prestamos/registro-libros';

import { Login } from './componentes/login/login';

import { Misprestamos } from './componentes/misprestamos/misprestamos';

import { GestionLibros } from './componentes/gestion-libros/gestion-libros';

import { adminGuard, authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'registro', pathMatch: 'full' },
  { path: 'inicio', component: Inicio, canActivate: [authGuard] },
  { path: 'prestamos', component: RegistroLibros, canActivate: [authGuard] },
  { path: 'registro', component: Login },
  { path: 'mis-prestamos', component: Misprestamos, canActivate: [authGuard] },
  { path: 'administracion', component: GestionLibros, canActivate: [authGuard, adminGuard] },
  { path: '**', redirectTo: 'registro' }
];
