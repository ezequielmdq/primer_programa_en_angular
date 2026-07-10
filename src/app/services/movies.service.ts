import { Inject, Injectable, InjectionToken } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pagina } from '../data/pagina';



export const REST_URL = new InjectionToken("https://api.themoviedb.org/3/movie/popular");

@Injectable()
export class MoviesService {

  private apiKey = '02910252245f8276bb2edbf724510082';
  
  constructor(private http: HttpClient, @Inject(REST_URL) private url: string) {}

  getMovies(): Observable<Pagina> {
    return this.http.get<Pagina>(
      `${this.url}?api_key=${this.apiKey}&language=es`
    );
  }
}
