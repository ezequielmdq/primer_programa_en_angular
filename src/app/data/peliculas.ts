export class Peliculas {

  id: string;
  original_title: string;
  poster_path: string;
  backdrop_path: string
  

  constructor(id: string, original_title: string, poster_path: string, backdrop_path: string) {
    this.id = id;
    this.original_title = original_title;
    this.poster_path = poster_path;
    this.backdrop_path = backdrop_path;
  }
  
}
