import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'ui-search-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.css',
})
export class SearchInputComponent {
  placeholder = input<string>('Buscar...');
  value = model<string>('');
  disabled = input<boolean>(false);
  ariaLabel = input<string>('Buscar');
}
