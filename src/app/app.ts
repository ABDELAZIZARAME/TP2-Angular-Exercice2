import { Component } from '@angular/core';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireContactComponent],
  template: `
    <h1>Exercice 2 - Data Binding</h1>
    <app-formulaire-contact></app-formulaire-contact>
  `
})
export class App { }