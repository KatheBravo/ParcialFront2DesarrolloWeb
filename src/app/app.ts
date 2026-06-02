/*
 * app.ts
 * ------
 * Es el ÚNICO componente de la aplicación. Aquí está toda la lógica:
 *   - El "molde" de una Biblioteca (interface).
 *   - La lista de bibliotecas que se muestra en la tabla.
 *   - Las llamadas al backend (GET, POST, PUT, DELETE) usando HttpClient.
 *
 * La parte visual (formulario + tabla) está en app.html.
 */
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

// Molde de una biblioteca. Los campos coinciden con los del backend.
// "id?" lleva "?" porque al crear todavía no existe (lo genera la base de datos).
interface Biblioteca {
  id?: number;
  nombre: string;
  direccion: string;
  telefono: string;
  responsable: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],      // FormsModule habilita [(ngModel)] en el formulario
  templateUrl: './app.html'
})
export class App implements OnInit {

  // Dirección del backend (debe estar corriendo en el puerto 8080).
  private url = 'http://localhost:8080/api/bibliotecas';

  // Lista que se pinta en la tabla.
  bibliotecas: Biblioteca[] = [];

  // Objeto enlazado al formulario (lo que el usuario escribe).
  biblioteca: Biblioteca = this.vacia();

  // Si es null estamos CREANDO; si tiene un id estamos EDITANDO esa biblioteca.
  editandoId: number | null = null;

  // Angular nos entrega HttpClient para hablar con el backend.
  constructor(private http: HttpClient) {}

  // Se ejecuta al abrir la página: carga la lista inicial.
  ngOnInit(): void {
    this.listar();
  }

  // LISTAR (GET): trae todas las bibliotecas y las muestra en la tabla.
  listar(): void {
    this.http.get<Biblioteca[]>(this.url).subscribe(datos => this.bibliotecas = datos);
  }

  // GUARDAR: si editamos -> actualiza (PUT); si no -> crea una nueva (POST).
  guardar(): void {
    if (this.editandoId !== null) {
      this.http.put(`${this.url}/${this.editandoId}`, this.biblioteca)
        .subscribe(() => this.terminar());
    } else {
      this.http.post(this.url, this.biblioteca)
        .subscribe(() => this.terminar());
    }
  }

  // EDITAR: pasa los datos de la fila al formulario para poder modificarlos.
  editar(b: Biblioteca): void {
    this.editandoId = b.id ?? null;
    this.biblioteca = { ...b };   // copia, para no tocar la fila directamente
  }

  // ELIMINAR (DELETE): borra la biblioteca y recarga la tabla.
  eliminar(id?: number): void {
    if (id == null) { return; }
    this.http.delete(`${this.url}/${id}`).subscribe(() => this.listar());
  }

  // CANCELAR: limpia el formulario y sale del modo edición.
  cancelar(): void {
    this.biblioteca = this.vacia();
    this.editandoId = null;
  }

  // Crea un objeto biblioteca vacío para el formulario.
  private vacia(): Biblioteca {
    return { nombre: '', direccion: '', telefono: '', responsable: '' };
  }

  // Al guardar correctamente: limpia el formulario y recarga la tabla.
  private terminar(): void {
    this.cancelar();
    this.listar();
  }
}
