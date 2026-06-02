/*
 * main.ts
 * -------
 * Punto de entrada del frontend. Es lo primero que se ejecuta:
 * arranca la aplicación Angular cargando el componente principal (App)
 * con la configuración de app.config.ts.
 */
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
