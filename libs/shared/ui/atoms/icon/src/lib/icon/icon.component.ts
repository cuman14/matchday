import { NgClass } from '@angular/common';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'ui-icon',
  standalone: true,
  imports: [NgClass],
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      [attr.viewBox]="'0 0 24 24'"
      [attr.fill]="filled() ? 'currentColor' : 'none'"
      [attr.stroke]="filled() ? 'none' : 'currentColor'"
      [ngClass]="colorClass()"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="ui-icon"
    >
      <use [attr.href]="iconHref()" />
    </svg>
  `,
  styleUrl: './icon.css',
})
export class IconComponent {
  name = input.required<string>();
  size = input<number>(24);
  filled = input<boolean>(false);
  color = input<string>('primary');

  colorClass = computed(() => (this.color() ? `text-${this.color()}` : ''));

  iconHref = computed(
    () => `/assets/icons/tabler-sprite.svg#tabler-${this.name()}`
  );
}
