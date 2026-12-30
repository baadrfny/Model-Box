import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { MODELS_DATA } from '../../data/models.data';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-comparator-page',
  imports: [RouterLink, CurrencyPipe, NavbarComponent],
  template: `
    <app-navbar [selectedCount]="selectedModels().length" />

    <main class="wrap">
      <h1>Comparateur</h1>
      <p class="muted">{{ selectedModels().length }} modèles sélectionnés sur 3 possibles.</p>

      @if (selectedModels().length === 0) {
        <section class="panel state">
          <h2>Aucun modèle sélectionné</h2>
          <p class="muted">Ajoutez jusqu’à 3 modèles depuis le catalogue pour les comparer.</p>
          <a class="btn primary" routerLink="/">Aller au catalogue</a>
        </section>
      } @else {
        <div class="panel scroll" tabindex="0" role="region" aria-label="Tableau comparatif">
          <table>
            <thead>
              <tr>
                <th scope="col">Critère</th>
                @for (model of selectedModels(); track model.id) {
                  <th scope="col">
                    <a [routerLink]="['/models', model.id]">{{ model.name }}</a>
                  </th>
                }
                @if (selectedModels().length < 3) {
                  <th scope="col"><a class="btn" routerLink="/">+ Ajouter un modèle</a></th>
                }
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Fournisseur</th>
                @for (model of selectedModels(); track model.id) {
                  <td>{{ model.provider }}</td>
                }
                @if (selectedModels().length < 3) { <td class="muted">—</td> }
              </tr>
              <tr>
                <th scope="row">Type</th>
                @for (model of selectedModels(); track model.id) {
                  <td>{{ model.categoryLabel }}</td>
                }
                @if (selectedModels().length < 3) { <td class="muted">—</td> }
              </tr>
              <tr>
                <th scope="row">Contexte</th>
                @for (model of selectedModels(); track model.id) {
                  <td>{{ model.contextTokens }}</td>
                }
                @if (selectedModels().length < 3) { <td class="muted">—</td> }
              </tr>
              <tr>
                <th scope="row">Entrée (USD / 1M)</th>
                @for (model of selectedModels(); track model.id) {
                  <td>{{ model.inputPriceUsd | currency:'USD':'symbol':'1.2-2' }}</td>
                }
                @if (selectedModels().length < 3) { <td class="muted">—</td> }
              </tr>
              <tr>
                <th scope="row">Sortie (USD / 1M)</th>
                @for (model of selectedModels(); track model.id) {
                  <td>{{ model.outputPriceUsd | currency:'USD':'symbol':'1.2-2' }}</td>
                }
                @if (selectedModels().length < 3) { <td class="muted">—</td> }
              </tr>
              <tr>
                <th scope="row">Statut</th>
                @for (model of selectedModels(); track model.id) {
                  <td>
                    @switch (model.status) {
                      @case ('Actif') { <span class="badge">Actif</span> }
                      @case ('Limité') { <span class="badge warn">Limité</span> }
                    }
                  </td>
                }
                @if (selectedModels().length < 3) { <td class="muted">—</td> }
              </tr>
            </tbody>
          </table>
        </div>
      }
    </main>
  `,
})
export class ComparatorPageComponent {
  selectedIds = signal<string[]>(['gpt-4o', 'claude-35-sonnet']);

  selectedModels = computed(() =>
    this.selectedIds()
      .slice(0, 3)
      .map((id) => MODELS_DATA.find((m) => m.id === id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
  );
}