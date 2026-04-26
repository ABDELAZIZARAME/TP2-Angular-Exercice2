import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formulaire-contact.html',
})
export class FormulaireContactComponent {
  // Partie A : Interpolation
  prenom: string = 'Ahmed';
  note: number = 17;
  notes: number[] = [14, 16, 18, 12, 17];
  dateAujourdhui: string = new Date().toLocaleDateString('fr-FR');

  // Partie B : Property Binding
  imageUrl: string = 'https://picsum.photos/200/100';
  boutonActif: boolean = false;
  tailleTexte: number = 18;
  classeCSS: string = 'alerte-info';

  // Partie C : Event Binding
  compteur: number = 0;
  couleurBouton: string = 'gris';
  texteInput: string = '';

  incrementer(): void { this.compteur++; }
  decrementer(): void { if (this.compteur > 0) this.compteur--; }
  reinitialiser(): void { this.compteur = 0; }
  changerCouleur(c: string): void { this.couleurBouton = c; }
  onFrappe(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.texteInput = input.value;
  }

  // Partie D : Two-Way Binding
  nom: string = '';
  email: string = '';
  telephone: string = '';
  age: number = 0;
}