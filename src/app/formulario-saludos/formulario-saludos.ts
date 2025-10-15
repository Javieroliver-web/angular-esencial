import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-saludos',
  standalone: true,
  templateUrl: './formulario-saludos.html',
  styleUrls: ['./formulario-saludos.css'],
  imports: [CommonModule]
})
export class FormularioSaludosComponent {
  nombre = signal<string>('');
  apellido = signal<string>('');

  saludoCompleto = computed(() => {
    const n = this.nombre().trim();
    const a = this.apellido().trim();
    if (!n && !a) return 'Esperando entrada...';
    if (!a) return `Hola, ${n}`;
    if (!n) return `Hola, ${a}`;
    return `Hola, ${n} ${a}`;
  });

  reset() {
    this.nombre.set('');
    this.apellido.set('');
  }
}
