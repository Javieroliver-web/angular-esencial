import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContadorService } from '../servicios/contador-service';

@Component({
  selector: 'app-contador',
  standalone: true,
  templateUrl: './contador.html',
  styleUrls: ['./contador.css'],
  imports: [CommonModule]
})
export class ContadorComponent {

  contadorService = inject(ContadorService);

  conteo = signal(this.contadorService.numero);


  incrementar() {
    this.conteo.update(n => n + 1);
  }

  decrementar() {
    this.conteo.update(n => n - 1);
  }

  limiteMaximo = computed(() => this.conteo() >= 10);
}
