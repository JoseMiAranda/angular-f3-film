import { Component, computed, inject, signal } from '@angular/core';
import { MoviesService } from '../../services/movies-service';
import { MovieCard } from "../../components/movie-card/movie-card";

@Component({
  selector: 'app-catalog-page',
  imports: [MovieCard],
  templateUrl: './catalog-page.html',
})
export default class CatalogPage {

  moviesService = inject(MoviesService);
  query = signal<string>('');

  filteredCatalogs = computed(() => {
    return this.moviesService.filterByQuery(this.query());
  });

  toogleFavoutite(id: number) {
    this.moviesService.toogleFavourite(id);
  }

}
