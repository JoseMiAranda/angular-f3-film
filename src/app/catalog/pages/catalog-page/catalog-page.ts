import { Component, inject } from '@angular/core';
import { CatalogApi } from '../../services/catalog-api';

@Component({
  selector: 'app-catalog-page',
  imports: [],
  templateUrl: './catalog-page.html',
})
export default class CatalogPage {

  catalogApi = inject(CatalogApi);

  catalogs = this.catalogApi.catalogs;

}
