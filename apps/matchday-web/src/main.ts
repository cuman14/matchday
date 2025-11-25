import { bootstrapApplication } from '@angular/platform-browser';
import 'zone.js';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import './styles.css';

bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err)
);
