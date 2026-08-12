import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { GestionLibros } from './gestion-libros';

describe('GestionLibros', () => {
  let component: GestionLibros;
  let fixture: ComponentFixture<GestionLibros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionLibros],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionLibros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
