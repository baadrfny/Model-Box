import { Routes } from '@angular/router';
import { CatalogPageComponent } from './pages/catalog/catalog-page.component';
import { ComparatorPageComponent } from './pages/comparator/comparator-page.component';
import { ModelDetailPageComponent } from './pages/model-detail/model-detail-page.component';
import { NotFoundPageComponent } from './pages/not-found/not-found-page.component';

export const routes: Routes = [
  { path: '', component: CatalogPageComponent },
  { path: 'comparateur', component: ComparatorPageComponent },
  { path: 'models/:id', component: ModelDetailPageComponent },
  { path: '**', component: NotFoundPageComponent },
];