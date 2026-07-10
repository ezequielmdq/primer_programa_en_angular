import { Peliculas } from './peliculas';

export class Pagina {
  page: string;
  results: Peliculas[];

  constructor(page: string, results: Peliculas[]) {
    this.page = page;
    this.results = results;
  }

}
