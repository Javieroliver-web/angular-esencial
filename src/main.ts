import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';

if (import.meta && (import.meta as any).env && (import.meta as any).env.PROD) {
  enableProdMode();
}

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));
