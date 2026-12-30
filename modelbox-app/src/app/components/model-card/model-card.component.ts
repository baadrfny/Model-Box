import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { AiModel } from '../../models/model.model';

@Component({
  selector: 'app-model-card',
  imports: [RouterLink, CurrencyPipe],
  template: `
    <article class="card" [class.on]="selected()">
      <div class="head">
        <span class="logo" aria-hidden="true">
          <img [src]="model().logo" alt="" width="22" height="22" />
        </span>
        <div>
          <h2>{{ model().name }}</h2>
          <p class="muted">{{ model().provider }}</p>
        </div>
      </div>
      <p>
        <span class="badge">{{ model().categoryLabel }}</span>
        <span class="badge">Contexte : {{ model().contextTokens }}</span>
      </p>
      <p class="muted">
        Entrée <strong>{{ model().inputPriceUsd | currency:'USD':'symbol':'1.2-2' }}</strong> / M,
        sortie <strong>{{ model().outputPriceUsd | currency:'USD':'symbol':'1.2-2' }}</strong> / M
      </p>
      <div class="foot">
        <a [routerLink]="['/models', model().id]" [attr.aria-label]="'Voir le détail de ' + model().name">
          Voir le détail ›
        </a>
        <button
          class="btn"
          [class.primary]="selected()"
          type="button"
          [disabled]="disabled() && !selected()"
          [attr.aria-pressed]="selected()"
          (click)="toggleCompare.emit(model().id)"
        >
          @if (selected()) {
            Sélectionné ✓
          } @else {
            + Comparer
          }
        </button>
      </div>
    </article>
  `,
})
export class ModelCardComponent {
  model = input.required<AiModel>();
  selected = input<boolean>(false);
  disabled = input<boolean>(false);
  toggleCompare = output<string>();
}