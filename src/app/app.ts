import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContadorComponent } from './contador/contador';
import { ListaTareasComponent } from './lista-tareas/lista-tareas';
import { AlertaComponent } from './alerta/alerta';
import { FormularioSaludosComponent } from './formulario-saludos/formulario-saludos';
import { FormsModule } from '@angular/forms';
import { HeroListComponent } from './heroes/hero-list/hero-list';
import { ContadorService } from './servicios/contador-service';
import { Logger } from './servicios/logger-service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ContadorComponent,
    ListaTareasComponent,
    AlertaComponent,
    FormularioSaludosComponent,
    FormsModule,
    HeroListComponent,
    ContadorService,
    Logger
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
