import { Component, computed, signal } from '@angular/core';
import { MODELS_DATA } from '../../data/models.data';
import { ModelCategory } from '../../models/model.model';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ModelCardComponent } from '../../components/model-card/model-card.component';

@Component({
  selector: 'app-catalog-page',
  imports: [NavbarComponent, ModelCardComponent],
  template: `
    <app-navbar [selectedCount]="selectedIds().length" />

    <main class="wrap">
      <div class="panel filters" role="search">
        <input
          type="search"
          aria-label="Rechercher un modèle"
          placeholder="Rechercher un modèle… (ex : GPT-4o, Claude)"
          [value]="searchQuery()"
          (input)="searchQuery.set($any($event.target).value)"
        />

        <select
          aria-label="Fournisseur"
          [value]="selectedProvider()"
          (change)="selectedProvider.set($any($event.target).value)"
        >
          <option value="">Tous les fournisseurs</option>
          @for (provider of providers(); track provider) {
            <option [value]="provider">{{ provider }}</option>
          }
        </select>

        @for (cat of categories; track cat.value) {
          <label class="pill">
            <input
              type="radio"
              name="cat"
              [value]="cat.value"
              [checked]="selectedCategory() === cat.value"
              (change)="selectedCategory.set(cat.value)"
            />
            {{ cat.label }}
          </label>
        }
      </div>

      @switch (viewState()) {
        @case ('error') {
          <section class="panel state error" role="alert">
            <h2>API injoignable</h2>
            <p class="muted">Le catalogue n’a pas pu être chargé. Vérifiez votre connexion puis réessayez.</p>
            <button class="btn primary" type="button" (click)="apiError.set(false)">Réessayer</button>
          </section>
        }
        @case ('empty') {
          <section class="panel state">
            <h2>Aucun modèle trouvé</h2>
            <p class="muted">Modifiez votre recherche ou retirez un filtre.</p>
            <button class="btn primary" type="button" (click)="resetFilters()">Réinitialiser les filtres</button>
          </section>
        }
        @default {
          <div class="catalog grid">
            @for (model of filteredModels(); track model.id) {
              <app-model-card
                [model]="model"
                [selected]="selectedIds().includes(model.id)"
                [disabled]="selectedIds().length >= 3"
                (toggleCompare)="onToggleCompare($event)"
              />
            }
          </div>
        }
      }
    </main>
  `,
})
export class CatalogPageComponent {
  private readonly models = signal(MODELS_DATA);

  readonly categories: { value: 'tout' | ModelCategory; label: string }[] = [
    { value: 'tout', label: 'Tout' },
    { value: 'texte', label: 'Texte' },
    { value: 'multimodal', label: 'Multimodal' },
    { value: 'vision', label: 'Vision' },
    { value: 'open', label: 'Open Source' },
  ];

  searchQuery = signal('');
  selectedProvider = signal('');
  selectedCategory = signal<'tout' | ModelCategory>('tout');
  selectedIds = signal<string[]>(['gpt-4o', 'claude-35-sonnet']);
  apiError = signal(false);

  providers = computed(() => [...new Set(this.models().map((m) => m.provider))]);

  filteredModels = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const prov = this.selectedProvider();
    const cat = this.selectedCategory();

    return this.models().filter((m) => {
      const matchQuery = !q || m.name.toLowerCase().includes(q) || m.provider.toLowerCase().includes(q);
      const matchProv = !prov || m.provider === prov;
      const matchCat = cat === 'tout' || m.tags.includes(cat);
      return matchQuery && matchProv && matchCat;
    });
  });

  viewState = computed<'error' | 'empty' | 'list'>(() => {
    if (this.apiError()) return 'error';
    if (this.filteredModels().length === 0) return 'empty';
    return 'list';
  });

  onToggleCompare(id: string): void {
    this.selectedIds.update((ids) => {
      if (ids.includes(id)) return ids.filter((x) => x !== id);
      if (ids.length >= 3) return ids;
      return [...ids, id];
    });
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedProvider.set('');
    this.selectedCategory.set('tout');
  }
}