import { Component, input, output } from '@angular/core';
import { Catalog } from '../../interfaces/catalog-model';

@Component({
  selector: 'movie-card',
  imports: [],
  templateUrl: './movie-card.html',
})
export class MovieCard {
  catalog = input.required<Catalog>();
  toogleFavourite = output<number>();
}
