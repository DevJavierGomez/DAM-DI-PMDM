import { Routes } from '@angular/router';
import { PopularMoviesPage } from './pages/popular-movies-page/popular-movies-page';
import { GraficaComponent } from './pages/grafica-component/grafica-component';

export const routes: Routes = [
  { path: 'popular-movies', component: PopularMoviesPage },
  { path: 'graficos', component: GraficaComponent},
  { path: '', redirectTo: 'popular-movies', pathMatch: 'full' },
  { path: '**', redirectTo: 'popular-movies' },
];
