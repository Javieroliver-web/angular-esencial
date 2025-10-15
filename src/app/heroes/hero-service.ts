import { Injectable, inject } from '@angular/core';
import { HEROES } from './mock-heroes';
import { Logger } from './logger.service';
import { Hero } from './hero';

@Injectable({
  providedIn: 'root'
})
export class HeroService {
  private logger = inject(Logger);

  getHeroes(): Hero[] {
    this.logger.log('Fetching heroes...');
    return [
  { id: 11, name: 'Dr Stone' },
  { id: 12, name: 'Narco' },
  { id: 13, name: 'Bombasto' },
  { id: 14, name: 'Celeritas' },
  { id: 15, name: 'Magneta' },
  { id: 16, name: 'RiderMan' },
];
  }
}
