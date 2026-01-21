import { Component, inject } from '@angular/core';
import { CatalogApi } from '../../services/catalog-api';
import { MovieCard } from "../../components/movie-card/movie-card";

@Component({
  selector: 'app-catalog-page',
  imports: [MovieCard],
  templateUrl: './catalog-page.html',
})
export default class CatalogPage {

  catalogApi = inject(CatalogApi);

  catalogs = this.catalogApi.catalogs;

  toogleFavoutite(id: number) {
    this.catalogApi.toogleFavourite(id);
  }

}
