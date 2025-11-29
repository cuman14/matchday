import { Component, OnInit, signal } from '@angular/core';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  isNative = signal(true);

  ngOnInit() {
    this.isNative.set(Capacitor.isNativePlatform());
  }
}
