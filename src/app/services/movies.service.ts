import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {


  private http = inject(HttpClient);
  
  private apiKey = '02910252245f8276bb2edbf724510082';
  private apiUrl = 'https://api.themoviedb.org/3/movie/popular';

  constructor() {}

  getMovies(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}?api_key=${this.apiKey}&language=es`
    );
  }
}
