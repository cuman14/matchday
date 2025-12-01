import { Component, computed, input } from '@angular/core';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'ui-avatar',
  standalone: true,
  imports: [],
  template: ` <img [src]="src()" [alt]="alt()" [class]="avatarClasses()" /> `,
  styleUrl: './avatar.css',
})
export class AvatarComponent {
  src = input.required<string>();
  alt = input<string>('');
  size = input<AvatarSize>('md');
  bordered = input<boolean>(false);

  avatarClasses = computed(() => {
    const classes = ['ui-avatar', `ui-avatar-${this.size()}`];
    if (this.bordered()) classes.push('ui-avatar-bordered');
    return classes.join(' ');
  });
}
