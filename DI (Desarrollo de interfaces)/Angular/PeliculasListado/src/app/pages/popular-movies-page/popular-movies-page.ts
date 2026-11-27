import { Component, inject, OnInit, signal } from '@angular/core';
import { MoviesService } from '../../service/movies-service';
import { PopularMoviesResponse } from '../../interface/movie.interface';
import { GraficaComponent } from '../grafica-component/grafica-component';

@Component({
  imports: [GraficaComponent],
  selector: 'app-popular-movies-page',
  styleUrl: './popular-movies-page.css',
  templateUrl: './popular-movies-page.html',
})
export class PopularMoviesPage implements OnInit {

  private moviesService = inject(MoviesService);
  movies = signal<PopularMoviesResponse['results']>([]);

  ngOnInit(): void {
    this.moviesService.getPopularMovies().subscribe((resp) => {
      this.movies.set(resp.results);
    });
  }

  getPoster(posterPath: string | null): string | null {
    return this.moviesService.getPosterUrl(posterPath);
  }
}
