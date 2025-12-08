import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-4">
      <h2 class="text-2xl font-bold mb-4">Perfil</h2>
      <p>Perfil de Usuario (Web)</p>
    </div>
  `,
})
export class ProfileComponent {}
