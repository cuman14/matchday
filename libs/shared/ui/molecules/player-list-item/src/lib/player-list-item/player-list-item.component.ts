import { Component, input, output } from '@angular/core';
import { AvatarComponent, CardComponent } from '@matchday/shared/ui';

@Component({
  selector: 'ui-player-list-item',
  standalone: true,
  imports: [AvatarComponent, CardComponent],
  template: `
    <ui-card
      class="ui-player-list-item"
      [class.ui-player-list-item-clickable]="clickable()"
      (click)="handleClick()"
      (keydown.enter)="handleClick()"
      [attr.tabindex]="clickable() ? 0 : null"
      [attr.role]="clickable() ? 'button' : null"
    >
      <div class="ui-player-list-item-content">
        <div class="ui-player-list-item-info">
          <ui-avatar [src]="avatarSrc()" [alt]="name()" size="md" />
          <div class="ui-player-list-item-text">
            <p class="ui-player-list-item-name">{{ name() }}</p>
            <p class="ui-player-list-item-subtitle">{{ subtitle() }}</p>
          </div>
        </div>
        <ng-content />
      </div>
    </ui-card>
  `,
  styleUrl: './player-list-item.css',
})
export class PlayerListItemComponent {
  avatarSrc = input<string>('');
  name = input.required<string>();
  subtitle = input<string>('');
  clickable = input<boolean>(true);

  itemClick = output<void>();

  handleClick(): void {
    if (this.clickable()) {
      this.itemClick.emit();
    }
  }
}
