import { Component } from '@angular/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [],
  template: '<ng-content />',
  styleUrl: './card.css',
  host: {
    class: 'ui-card',
  },
})
export class CardComponent {}
