import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [ CommonModule ],
  templateUrl: './lista-tareas.html',
  styleUrls: ['./lista-tareas.css']
})
export class ListaTareasComponent {
  tareas = signal<string[]>(['Comprar pan','Estudiar Angular','Hacer ejercicio']);

  eliminarTarea(index: number) {
    this.tareas.update(arr => arr.filter((_, i) => i !== index));
  }

  agregar(tareaInput: HTMLInputElement) {
    const val = tareaInput.value.trim();
    if (!val) return;
    this.tareas.update(arr => [...arr, val]);
    tareaInput.value = '';
  }

  trackByIndex(index: number, item: string) {
    return index;
  }
}
