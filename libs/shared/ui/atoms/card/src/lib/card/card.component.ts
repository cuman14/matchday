import { Component } from '@angular/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [],
  template: '<ng-content />',
  host: {
    class:
      'block p-4 rounded-3xl overflow-hidden bg-card-light shadow-sm transition-colors duration-200',
  },
})
export class CardComponent {}
