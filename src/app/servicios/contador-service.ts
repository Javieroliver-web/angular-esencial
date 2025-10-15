import { Component, Injectable } from '@angular/core';

@Component({
  selector: 'app-contador-service',
  template: ''
})

@Injectable({
  providedIn: 'root'
})
export class ContadorService {
  numero: number = 0;

  incrementar() {
    this.numero++;
  }

  decrementar() {
    this.numero--;
  }
}
