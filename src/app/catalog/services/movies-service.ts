import { Injectable, signal } from '@angular/core';
import { Catalog } from '../interfaces/catalog-model';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  _catalogs = signal<Catalog[]>([
    {
      id: 1,
      title: 'Inception',
      year: 2010,
      director: 'Christopher Nolan',
      image: 'https://placehold.co/400x600/000000/FFF?text=Inception',
      synopsis:
        'Un ladrón que roba secretos corporativos a través del uso de la tecnología de compartir sueños.',
      favorite: false,
    },
    {
      id: 2,
      title: 'Interstellar',
      year: 2014,
      director: 'Christopher Nolan',
      image: 'https://placehold.co/400x600/1a1a1a/FFF?text=Interstellar',
      synopsis:
        'Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de asegurar la supervivencia de la humanidad.',
      favorite: false,
    },
    {
      id: 3,
      title: 'The Matrix',
      year: 1999,
      director: 'Lana Wachowski',
      image: 'https://placehold.co/400x600/003300/FFF?text=Matrix',
      synopsis:
        'Un hacker informático aprende de rebeldes misteriosos sobre la verdadera naturaleza de su realidad y su papel en la guerra contra sus controladores.',
      favorite: false,
    },
    {
      id: 4,
      title: 'Avengers: Endgame',
      year: 2019,
      director: 'Anthony Russo',
      image: 'https://placehold.co/400x600/330000/FFF?text=Avengers',
      synopsis: 'Después de los eventos devastadores de Infinity War, el universo está en ruinas.',
      favorite: false,
    },
    {
      id: 5,
      title: 'Coco',
      year: 2017,
      director: 'Lee Unkrich',
      image: 'https://placehold.co/400x600/ff6600/FFF?text=Coco',
      synopsis:
        'El aspirante a músico Miguel, se enfrenta a la prohibición ancestral de la música de su familia y entra a la Tierra de los Muertos.',
      favorite: false,
    },
    {
      id: 6,
      title: 'Joker',
      year: 2019,
      director: 'Todd Phillips',
      image: 'https://placehold.co/400x600/660066/FFF?text=Joker',
      synopsis:
        'En Gotham City, el comediante mentalmente con problemas Arthur Fleck es ignorado y maltratado por la sociedad.',
      favorite: false,
    },
  ]);

  catalogs = this._catalogs.asReadonly();

  toogleFavourite(id: number) {
    const idx = this._catalogs().findIndex(catalog => catalog.id === id);
    if(idx === -1) return;
    this._catalogs.update(prevCatalogs => {
      const copy = [...prevCatalogs];
      copy[idx].favorite = !copy[idx].favorite;
      return copy;
    });
  }

  filterByQuery(query: string) {
    const formattedQuery = query.toLocaleLowerCase().trim();
    return this._catalogs().filter(catalog => {
      const formattedTitle = catalog.title.toLocaleLowerCase().trim();
      return formattedTitle.includes(formattedQuery);
    });
  }
}
