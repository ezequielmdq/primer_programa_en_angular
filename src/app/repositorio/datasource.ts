import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Peliculas } from "../data/peliculas";
import { MoviesService } from "../services/movies.service";

@Injectable()
export class DataSource {

    private data: Peliculas[] = [];

    constructor(private serviceData: MoviesService) {
        this.serviceData.getMovies().subscribe(response => {
            this.data = response.results;
        });
    }

    getData() : Peliculas[] {
        return this.data;
    }

}