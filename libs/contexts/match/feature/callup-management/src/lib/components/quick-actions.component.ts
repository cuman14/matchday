import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { ButtonComponent } from '@matchday/ui/atoms/button';
import { IconComponent } from '@matchday/ui/atoms/icon';

@Component({
  selector: 'ui-match-quick-actions',
  standalone: true,
  imports: [ButtonComponent, IconComponent],
  template: `
    <section>
      <h2 class="text-lg font-bold leading-tight tracking-tight pb-3">
        Acciones Rápidas
      </h2>
      <div class="flex items-center gap-3">
        <ui-button [variant]="'secondary'" (click)="reminder.emit()">
          <ui-icon name="send" />
          Recordar
        </ui-button>
        <ui-button [variant]="'secondary'" (click)="refresh.emit()">
          <ui-icon name="refresh" />
          Refrescar
        </ui-button>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickActionsComponent {
  reminder = output<void>();
  refresh = output<void>();
}
