import { Component } from '@angular/core';

@Component({
  selector: 'ui-avatar-group',
  standalone: true,
  imports: [],
  template: '<ng-content />',
  host: {
    class:
      'flex items-center -space-x-2 [&>ui-avatar]:ring-2 [&>ui-avatar]:ring-surface-light [&>ui-avatar]:rounded-full',
  },
})
export class AvatarGroupComponent {}
