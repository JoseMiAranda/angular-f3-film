import { Component, computed, inject, signal } from '@angular/core';
import { CatalogApi } from '../../services/catalog-api';
import { MovieCard } from "../../components/movie-card/movie-card";

@Component({
  selector: 'app-catalog-page',
  imports: [MovieCard],
  templateUrl: './catalog-page.html',
})
export default class CatalogPage {

  catalogApi = inject(CatalogApi);
  query = signal<string>('');

  filteredCatalogs = computed(() => {
    return this.catalogApi.filterByQuery(this.query());
  });

  toogleFavoutite(id: number) {
    this.catalogApi.toogleFavourite(id);
  }

}
