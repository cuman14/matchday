import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PageConfig } from '@matchday/core/layout';
import {
  AvatarComponent,
  AvatarGroupComponent,
  CardComponent,
  IconComponent,
  ProgressComponent,
  SectionTitleDirective,
} from '@matchday/shared/ui';
import { ButtonComponent } from '@matchday/ui/atoms/button';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    AvatarComponent,
    AvatarGroupComponent,
    ProgressComponent,
    SectionTitleDirective,
    IconComponent,
    ButtonComponent,
  ],
  templateUrl: './manager-dashboard.component.html',
  styleUrl: './manager-dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagerDashboardComponent implements PageConfig {
  // PageConfig implementation (platform-agnostic)
  pageTitle = 'Mi Equipo';
  pageShowHeader = true;
  pageEnableRefresh = true;

  onPageRefresh(): void {
    // TODO: Implement refresh logic to reload dashboard data
    console.log('Refreshing dashboard data...');
  }

  // Component data
  teamName = signal('Team Name 2 F.C.');
  teamLogo = signal(
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAFCVoVTUPyg41ROf6SpicktfufEPwE_dCBlMWpFNEalp42RafnbTTOZw0_M3DTb8juASK65L7xU5QaLhMTO6VFYVu7JkOxKJ4VhCPDgG2kKlbYnKlWGPk7FBbzWxOV7ARHmMfVpecTcMjkiBajUulsDZekPAkMK6A9f1KeVa9fZadosdB3aV2UA6KDxhtxepXtyBGuoqOydM_4DFqZzbT0udEHEiigA38N0qngs-xvK2gjx9DFHxuNDmK9IAPJMechrz-OFRCF5ATF'
  );

  nextMatch = signal({
    homeTeam: {
      name: 'Team Name F.C.',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKgWeYhMX9JsTb_-njz-6gXI-CxKzhDycrK-eqEvyY0rGk37sEVlgMRMXW0HAV5qDmLpXDYXr-hDUj8A6pN585WqkqRBpQEnUcbV4a45_1BSpbhfhgPts5eOsAzBWu08FaxijdrF72R68RSl06AcFiKaoXlvGIfhWwwKJIVR8XjFA65jqODEhg1i6cx8zzhwU5SMje5D0-_pPOdtH2vatHtsEYKBecd7uC1P1jqVljC_Om4L38cveWwMdfHO2x35UojTgHb3FDR-Ab',
    },
    awayTeam: {
      name: 'Rival Team FC',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEHWsP-1r7vOdrzuGQIvaA1ryrPCFZRzkdM5cvSHi-LTReJWusgOzCpzc4oE57kOXj2bguQ6wnV0eYa41oA8jRWLq8kWsO3hUkxicMySMlF9deV0gkFK243JK1RMeE-PLp9EiNYYd3zNEh9HT5o0zNI51M6HXAnsyb8CTxEWUnNCjjYAj2kq8cpjgcihc6KRSir4NBjWMM5tnbOp47QmwAeRXURe_MOUyNMtMeDIcCdFFTZuBUFT5rG4JfnAbeBPbka2LV7q6zR1Pq',
    },
    daysUntil: 2,
    dateTime: 'Sábado, 20:00 - Cancha Principal',
    league: 'Liga Amateur de Fin de Semana',
  });

  callupStatus = signal({
    confirmed: 10,
    total: 15,
    players: [
      {
        src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDg3n5vCeHuBkWjLAS5PjNzd9FOglIKG5PVX-MNlSP60NL8CFxpEkOFoU10QCqk9i6bulMQUtqJJCSb9GktM_7L4D5uBNdjbezwAeIWAI1qpcRQI-qA894ppCZ41nlSsdRU7mDSfR3IUanJu5VpVTIQUBMT7ap78CkU6l8DacMmPlvNF-sfddRPZZP0tiy6JJAuNU0ZJvxPONELWCelBgOz5XI9u9WtIAXRqMFv1i3LriPYEFNi8nfE2mxG9N-x-M90m77DUvXujWGh',
        alt: 'Jugador 1',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWWC_XrhqGJYZ4RGzXcIwsEa7CaPrUdSaLLOAQooTD1ybPPM6N1fvz5PtSYy3PePicDJvyO4bcqQv8uTHO27FpjhB4HRw0xbN_jOpVraRPRs23zO2ZiE1hez4QIX29qAj1nArfScDrSy3Kcp9Y9DAYidg8mFI73EMhUVi8xqHmH3EMzc1EEGSFS_P7DsMi2kyBT3BBRs-VAa2ETKt9oW1bYvtVKpVcGavEmSypvBJbQI69kbLkRm53z2pG4KWadaKhWpU5novHJG4g',
        alt: 'Jugador 2',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlPTUzAlzpqj8eKjZt6Yj6kpNZivtRxNnQrftalSTbgwqXJskpseFjU_aq5nJMqyoD0x6qDl067ICfZj4wxjXOGyHrQ2LAEEh8Hei6Dnd8Ql16JUogttN_IFdMjwwUpMhWHeJKXb9FiAU3jCo2oSZcgc6EW2v5J1Ov95mLadzT99Mp-FYyVz0Z1-eu8sxCYdslj2ERzYdIJNMDq60JBY4N6h9aITy2LfmKj6maRxnKFXgSKAqYzTE4T2e3bIPibrolAugf8IG1bfbB',
        alt: 'Jugador 3',
      },
    ],
    additionalCount: 7,
  });

  formation = signal({
    name: '4-4-2',
    backgroundImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBo3Fuiib-4MeoNdZnuZkXBqVw5gnlgEKCqyjYR0taa9BdT1AL3TPMdhadexTgL6NXrOguyEtItjdhG0wN6z5voHLBc8MChVy_vq1X2NlwiJvnI0S29fUY11eWCA7jKKZZKcBKfXmteOiUlAaCBTwDYS0xybR_JmzdpBSv4dOKjQTg3ENkrO3xyVkU12a3WAx7Fsm0sGkxgkqVV4V3RWMHkGuXJgsXHJomgWEwsUWntJv6CdZ4e5-iCsPrvuMlDceVQ27XvTKq-w2g5',
  });

  get confirmationPercentage(): number {
    return Math.round(
      (this.callupStatus().confirmed / this.callupStatus().total) * 100
    );
  }
}
