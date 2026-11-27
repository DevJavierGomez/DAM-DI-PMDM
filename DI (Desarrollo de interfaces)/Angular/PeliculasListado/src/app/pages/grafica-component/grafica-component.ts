import { Component, signal } from '@angular/core';
import { NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';

@Component({
  imports: [NgxChartsModule],
  selector: 'app-grafica-component',
  styleUrl: './grafica-component.css',
  templateUrl: './grafica-component.html',
})
export class GraficaComponent {

  chartData = signal<{ name: string; value: number }[]>([
    { name: 'Acción', value: 120 },
    { name: 'Comedia', value: 85 },
    { name: 'Drama', value: 95 },
    { name: 'Ciencia Ficción', value: 110 },
    { name: 'Terror', value: 60 },
  ]);

  view: [number, number] = [800, 400];
  colorScheme = {
    name: 'movie-genres',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#0d6efd', '#198754', '#ffc107', '#dc3545', '#0dcaf0'],
  };

  onSelect(event: unknown): void {
    console.log('Elemento seleccionado:', event);
  }
}
