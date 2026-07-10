import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataSource } from '../../repositorio/datasource';
import { Peliculas } from '../../data/peliculas';


@Component({
  selector: 'home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
    
  movies: Peliculas[] = [];
  imageBaseUrl = 'https://image.tmdb.org/t/p/original';
  private moviesData = inject(DataSource);

  ngOnInit(): void {
    
      this.movies = this.moviesData.getData();

  }
}