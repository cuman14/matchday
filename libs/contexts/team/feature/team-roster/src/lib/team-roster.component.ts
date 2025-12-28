import { ButtonComponent } from './../../../../../../shared/ui/atoms/button/src/lib/button.component';
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { PageConfig } from '@matchday/core/layout';
import {
  FabComponent,
  IconComponent,
  PlayerListItemComponent,
  StatCardComponent,
} from '@matchday/shared/ui';
import { Position, TeamPlayer } from '@matchday/team/domain';

interface PlayerViewModel {
  id: string;
  name: string;
  position: string;
  avatarUrl: string;
}

@Component({
  selector: 'lib-team-roster',
  standalone: true,
  imports: [
    CommonModule,
    StatCardComponent,
    PlayerListItemComponent,
    ButtonComponent,
    IconComponent,
  ],
  templateUrl: './team-roster.component.html',
  styleUrl: './team-roster.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamRosterComponent implements PageConfig {
  pageTitle = 'Gestión de Equipo';
  pageShowHeader = true;
  pageEnableRefresh = true;

  private readonly router: Router;

  constructor(router: Router) {
    this.router = router;
  }

  onPageRefresh(): void {
    this.loadPlayers();
  }

  private readonly maxPlayers = 25;

  players = signal<TeamPlayer[]>([
    new TeamPlayer('1', 'Lionel Messi', 'messi@team.com', Position.FORWARD, 10),
    new TeamPlayer(
      '2',
      'Cristiano Ronaldo',
      'cr7@team.com',
      Position.FORWARD,
      7
    ),
    new TeamPlayer('3', 'Neymar Jr.', 'neymar@team.com', Position.FORWARD, 11),
    new TeamPlayer(
      '4',
      'Kylian Mbappé',
      'mbappe@team.com',
      Position.FORWARD,
      9
    ),
    new TeamPlayer(
      '5',
      'Kevin De Bruyne',
      'kdb@team.com',
      Position.MIDFIELDER,
      17
    ),
    new TeamPlayer('6', 'Luis Suarez', 'lsu@team.com', Position.FORWARD, 17),
  ]);

  playerViewModels = computed<PlayerViewModel[]>(() =>
    this.players().map((player) => ({
      id: player.id,
      name: player.name,
      position: this.getPositionLabel(player.position),
      avatarUrl: this.getPlayerAvatar(player.id),
    }))
  );

  totalPlayersLabel = computed(
    () => `(${this.players().length}/${this.maxPlayers})`
  );

  private loadPlayers(): void {
    console.log('Loading players...');
  }

  private getPositionLabel(position: Position): string {
    const labels: Record<Position, string> = {
      [Position.GOALKEEPER]: 'Portero',
      [Position.DEFENDER]: 'Defensa',
      [Position.MIDFIELDER]: 'Centrocampista',
      [Position.FORWARD]: 'Delantero',
    };
    return labels[position];
  }

  private getPlayerAvatar(playerId: string): string {
    const avatars: Record<string, string> = {
      '1': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbm1wKOC4gnKXTvfgMLoGGIpHt7_egQ1jJ1MrG-aesKOH7nr3LQC07y7PNNkX7Dkguzs9Ue_Dc-mtL7qYRBrC4KHMkX7GvSDXRUHreVb7pyquPHaZNc-67L1rihyrBqXQfmKa-8xzS_sDvIlc884bxe96-kz3Ko-8PwqHxhSn-sWyFV3Hs8z6TMFle_rHMXT0pNjLfr91KcH06thP7poXD_ns3z6e6H7fHe8pT0rc0BbnZDwBqG8n2mlDSba47-7N9w8s4uka2LMPu',
      '2': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb1Te5mP7OKngOFwhXq9ud1a4JloD6p91SwDUTmBC7FeXVOVTDcb9C9ttjBUedcUfrUz8oe3hPiaaM0KBj4cmvUy6XkK20xG_KUju6XHZzko2qPq7V4V5ThuZvG9VfXP3-8vfOlzpIa0xXIrZkqogRWplNMS9TgHgwH44H1OpiOdQ976eI68ZVDhQilDviDZw42VzHveDaRZMRGa3t1iI40H-Y6Z2YOTc7-RpnyOuaAvV3LapCi-d0aEkAWsjOz1-aRJHVQGWjEDe6',
      '3': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnOrpviOzGw5Ww5msj3hnN_4l0fbobEo4gp8cuhoFIYVrS9q9S0hyiQ5vsFnQzpeiXpwCn3Iu0WgU_Yig6TdQIEknARhAGqi5V3p6yA58KLbxdher3cn23fKRxvpBuDxsIpaENd2pC25ZP2oEjUA9V_1NBAAoqDL-WZksi9Os_3pyvGlOUD8voCHXyfeO_f2okil9GSq-okf79D8D4ntm7Q5dmpGFZhP-QxveOOoFndP_M3j7Ck9yh4oDR1cc9ln4qWRf6pQUplhhU',
      '4': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo2KE9uFQ1ldfQCU79-zkhp1oP0VY110qGh6V84lG7GbgIekLHBJT_zOs4OGG9QTRZod4ZvSVaiou_kcDgNmj-bxZS5tiMKpAe7aphVtSpLbAQ2WjevzVsfngavIaOecK067LlDr7blfwbPDmtvJg-14EL7jaIIY4PpnH7NK5T1ETJOm5HvdmpiGempPVwjQXNOxeGhnh5VyzXNf7aR9TuM35EpSmQgtgBs7UQmA2LqtKc0xiwofB01crZIRW4BrkaflpNcNpOx5C_',
      '5': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqVmNjqcAJEX10JfykxXT1-XbrWwBj5HAr0xvdFa6WZuzSAHAnY9AZBN6UywgfDK1WsMhR2zsDm3h-NWefXn6D_SGDmWypQZyV2aNPfFtOXYl-tQKsuZembuWUVMkJQbyNcfhWYTYN4F4eAPtfwOkATE4RdynRDEmrgo1vAc_pdxDM_t5YYleyHGv_2LgDWowo-xn4V3LjXuusRzRsogFYiDKfLzXpcE4LAbzywg2BZcu42ueOkiwSWS2bjkus6KrGnhFhwSUHwGap',
    };
    return avatars[playerId] || '';
  }

  goToPlayerDetail(playerId: string): void {
    this.router.navigate(['/team/players', playerId]);
  }

  goToAddPlayer(): void {
    this.router.navigate(['/team/players/new']);
  }
}
