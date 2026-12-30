import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="nav">
      <div>
        <a class="brand" routerLink="/"><b>◈</b> ModelBox</a>
        <nav class="tabs" aria-label="Principale">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Catalogue</a>
          <a routerLink="/comparateur" routerLinkActive="active">Comparateur</a>
          <span class="badge">{{ selectedCount() }}/3 modèles</span>
        </nav>
        <a class="btn primary" routerLink="/comparateur">Comparer ({{ selectedCount() }})</a>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  selectedCount = input<number>(0);
}