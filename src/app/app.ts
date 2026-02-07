import { ApplicationConfig, Component, OnInit, signal } from '@angular/core';
import { MoviesService } from './services/movies.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  movies: any[] = [];
  imageBaseUrl = 'https://image.tmdb.org/t/p/original';

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    this.moviesService.getMovies().subscribe(response => {
      this.movies = response.results;
    });
  }
}
