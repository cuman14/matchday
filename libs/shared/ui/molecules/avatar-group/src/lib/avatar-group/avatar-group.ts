import { Component } from '@angular/core';

@Component({
  selector: 'ui-avatar-group',
  standalone: true,
  imports: [],
  template: '<ng-content />',
  styleUrl: './avatar-group.css',
  host: {
    class: 'ui-avatar-group',
  },
})
export class AvatarGroupComponent {}
