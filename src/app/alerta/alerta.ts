import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-alerta',
  standalone: true,
  templateUrl: './alerta.html',
  styleUrls: ['./alerta.css']
})
export class AlertaComponent {
  esImportante = signal<boolean>(true);

  cambiarImportancia() {
    this.esImportante.set(!this.esImportante());
  }
}
