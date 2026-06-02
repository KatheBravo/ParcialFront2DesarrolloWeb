/*
 * app.config.ts
 * -------------
 * Configuración global de la aplicación Angular.
 * Aquí registramos lo que toda la app necesita. En este proyecto solo
 * necesitamos "provideHttpClient()", que habilita hacer peticiones HTTP
 * (GET, POST, PUT, DELETE) al backend de Spring Boot.
 */
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient()
  ]
};
