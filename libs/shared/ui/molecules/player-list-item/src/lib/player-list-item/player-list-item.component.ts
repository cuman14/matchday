import { Component, input, output } from '@angular/core';
import { AvatarComponent } from '../../../../../atoms/avatar/src/index';
import { CardComponent } from '../../../../../atoms/card/src/index';

@Component({
  selector: 'ui-player-list-item',
  standalone: true,
  imports: [AvatarComponent, CardComponent],
  template: `
    <ui-card
      class="w-full transition-all duration-2000"
      [class.cursor-pointer]="clickable()"
      [class.hover:shadow-md]="clickable()"
      [class.active:scale-95]="clickable()"
      (click)="handleClick()"
      (keydown.enter)="handleClick()"
      [attr.tabindex]="clickable() ? 0 : null"
      [attr.role]="clickable() ? 'button' : null"
    >
      <div class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <ui-avatar [src]="avatarSrc()" [alt]="name()" size="md" />
          <div class="flex flex-col justify-center">
            <p
              class="text-base font-semibold text-text-primary line-clamp-1 m-0"
            >
              {{ name() }}
            </p>
            <p class="text-sm font-normal text-text-secondary line-clamp-2 m-0">
              {{ subtitle() }}
            </p>
          </div>
        </div>
        <ng-content />
      </div>
    </ui-card>
  `,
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
