import { NgClass } from '@angular/common';
import { Component, input, output, ViewEncapsulation } from '@angular/core';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { IconComponent } from '@matchday/ui/atoms/icon';

export interface StatButtonAvatar {
  src: string;
  count?: number;
}

/**
 * Stat button component for displaying numbers and avatars.
 */
@Component({
  selector: 'ui-stat-button',
  standalone: true,
  imports: [IconComponent, AvatarComponent, NgClass],
  template: `
    <button type="button" class="ui-stat-button" (click)="buttonClick.emit()">
      <div class="ui-stat-button-header">
        <span class="ui-stat-button-title">{{ title() }}</span>
        <ui-icon
          [name]="icon()"
          [ngClass]="'ui-stat-button-icon text-' + iconColor()"
          class="w-5 h-5"
        />
      </div>
      <div class="ui-stat-button-avatars">
        @if (avatars().length > 0) { @for (avatar of avatars().slice(0, 3);
        track $index) {
        <div class="ui-stat-button-avatar-wrapper">
          <ui-avatar [src]="avatar.src" size="sm" shape="rounded" />
          @if (avatar.count && avatar.count > 0) {
          <span class="ui-stat-button-avatar-badge">{{ avatar.count }}</span>
          }
        </div>
        } @if (avatars().length > 3) {
        <div class="ui-stat-button-more">+{{ avatars().length - 3 }}</div>
        } } @else {
        <span class="ui-stat-button-empty">{{ emptyText() }}</span>
        }
      </div>
      @if (summary()) {
      <span class="ui-stat-button-summary">{{ summary() }}</span>
      }
    </button>
  `,
  styleUrl: './stat-button.css',
  encapsulation: ViewEncapsulation.None,
})
export class StatButtonComponent {
  title = input.required<string>();
  icon = input.required<string>();
  iconColor = input<string>('primary');
  avatars = input<StatButtonAvatar[]>([]);
  emptyText = input<string>('Sin registros');
  summary = input<string>('');
  buttonClick = output<void>();
}
