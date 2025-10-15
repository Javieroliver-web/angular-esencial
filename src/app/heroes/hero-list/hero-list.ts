import { Component, inject, signal } from '@angular/core';
import { HeroService } from './hero.service';
import { Hero } from './hero';

@Component({
  selector: 'app-hero-list',
  standalone: true,
  template: `
    <h2>Hero List</h2>
    <ul>
      <li *ngFor="let hero of heroes()">
        {{ hero.name }}
      </li>
    </ul>
  `
})
export class HeroListComponent {
  private heroService = inject(HeroService);
  heroes = signal<Hero[]>(this.heroService.getHeroes());
}
