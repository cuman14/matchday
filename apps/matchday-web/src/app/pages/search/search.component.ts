import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-4">
      <h2 class="text-2xl font-bold mb-4">Buscar</h2>
      <p>Buscador (Web)</p>
    </div>
  `,
})
export class SearchComponent {}
