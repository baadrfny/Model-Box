import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, NavbarComponent],
  template: `
    <app-navbar [selectedCount]="selectedCount()" />

    <main class="wrap">
      <section class="panel state">
        <p class="code">404</p>
        <h1>Page introuvable</h1>
        <p class="muted">Cette adresse ne correspond à aucune page de ModelBox.</p>
        <a class="btn primary" routerLink="/">Retour au catalogue</a>
      </section>
    </main>
  `,
})
export class NotFoundPageComponent {
  selectedCount = signal(2);
}