import { Component, input, output, ViewEncapsulation } from '@angular/core';
import { AvatarComponent } from '../../../../atoms/avatar/src/index';
import { IconComponent } from '../../../../atoms/icon/src/index';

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
  imports: [IconComponent, AvatarComponent],
  template: `
    <button
      type="button"
      class="flex flex-col w-full p-3 rounded-lg border border-border-light bg-transparent text-left cursor-pointer transition-all duration-200 hover:border-primary/50 hover:bg-primary/5"
      (click)="buttonClick.emit()"
    >
      <div class="flex items-center justify-between w-full mb-2">
        <span class="text-sm font-bold text-text-primary">{{ title() }}</span>
        <ui-icon [name]="icon()" [color]="iconColor()" class="w-5 h-5" />
      </div>
      <div class="flex items-center -space-x-2 py-1 h-8">
        @if (avatars().length > 0) { @for (avatar of avatars().slice(0, 3);
        track $index) {
        <div class="relative z-1 hover:z-10">
          <div class="border-2 border-white rounded-md overflow-hidden">
            <ui-avatar [src]="avatar.src" size="sm" />
          </div>
          @if (avatar.count && avatar.count > 0) {
          <span
            class="absolute -top-1 -right-1 flex items-center justify-center min-w-3.5 h-3.5 px-0.5 text-[8px] font-bold text-white bg-primary rounded-full border border-white"
          >
            {{ avatar.count }}
          </span>
          }
        </div>
        } @if (avatars().length > 3) {
        <div
          class="flex items-center justify-center w-6 h-6 text-[10px] font-medium text-text-tertiary bg-surface-secondary rounded-md border-2 border-white"
        >
          +{{ avatars().length - 3 }}
        </div>
        } } @else {
        <span class="text-[10px] italic text-text-tertiary">{{
          emptyText()
        }}</span>
        }
      </div>
      @if (summary()) {
      <span class="text-[10px] text-text-tertiary mt-1">{{ summary() }}</span>
      }
    </button>
  `,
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
