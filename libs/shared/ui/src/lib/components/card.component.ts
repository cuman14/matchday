import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'matchday-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cardClasses">
      <div *ngIf="title" class="card-header">
        <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
      </div>
      <div class="card-body">
        <ng-content></ng-content>
      </div>
      <div *ngIf="hasFooter" class="card-footer">
        <ng-content select="[footer]"></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .card {
      @apply bg-white rounded-lg shadow-md overflow-hidden;
    }
    
    .card-header {
      @apply px-6 py-4 border-b border-gray-200;
    }
    
    .card-body {
      @apply px-6 py-4;
    }
    
    .card-footer {
      @apply px-6 py-4 bg-gray-50 border-t border-gray-200;
    }
  `],
})
export class CardComponent {
  @Input() title?: string;
  @Input() hasFooter = false;

  get cardClasses(): string {
    return 'card';
  }
}
