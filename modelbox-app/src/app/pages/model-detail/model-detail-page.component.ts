import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MODELS_DATA } from '../../data/models.data';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-model-detail-page',
  imports: [RouterLink, CurrencyPipe, NavbarComponent],
  template: `
    <app-navbar [selectedCount]="selectedIds().length" />

    <main class="wrap">
      <p><a routerLink="/">‹ Retour</a></p>

      @if (model(); as m) {
        <article class="panel detail">
          <div class="head">
            <span class="logo" aria-hidden="true">
              <img [src]="m.logo" alt="" width="22" height="22" />
            </span>
            <div>
              <h2>{{ m.name }}</h2>
              <span class="muted">{{ m.provider }}, {{ m.categoryLabel }}</span>
            </div>
          </div>

          <p>{{ m.description }}</p>

          <dl>
            <div><dt>Date de sortie</dt><dd>{{ m.releaseDate }}</dd></div>
            <div><dt>Contexte</dt><dd>{{ m.contextTokens }}</dd></div>
            <div><dt>Prix d’entrée</dt><dd>{{ m.inputPriceUsd | currency:'USD':'symbol':'1.2-2' }} / 1M tokens</dd></div>
            <div><dt>Prix de sortie</dt><dd>{{ m.outputPriceUsd | currency:'USD':'symbol':'1.2-2' }} / 1M tokens</dd></div>
          </dl>

          <button
            class="btn"
            [class.primary]="isSelected()"
            type="button"
            [disabled]="selectedIds().length >= 3 && !isSelected()"
            [attr.aria-pressed]="isSelected()"
            (click)="toggleCompare(m.id)"
          >
            @if (isSelected()) {
              Sélectionné ✓
            } @else {
              + Comparer
            }
          </button>
        </article>
      } @else {
        <section class="panel state">
          <h2>Modèle introuvable</h2>
          <p class="muted">Aucun modèle ne correspond à cet identifiant.</p>
          <a class="btn primary" routerLink="/">Retour au catalogue</a>
        </section>
      }
    </main>
  `,
})
export class ModelDetailPageComponent {
  private readonly route = inject(ActivatedRoute);

  private readonly modelId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' }
  );

  selectedIds = signal<string[]>(['gpt-4o', 'claude-35-sonnet']);

  model = computed(() => MODELS_DATA.find((item) => item.id === this.modelId()));
  isSelected = computed(() => {
    const current = this.model();
    return current ? this.selectedIds().includes(current.id) : false;
  });

  toggleCompare(id: string): void {
    this.selectedIds.update((ids) => {
      if (ids.includes(id)) return ids.filter((x) => x !== id);
      if (ids.length >= 3) return ids;
      return [...ids, id];
    });
  }
}