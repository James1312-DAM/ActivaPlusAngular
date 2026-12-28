import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { jwtInterceptor } from './jwt-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    //provideHttpClient activa las llamadas HTTP en toda la app. 
    //Sin él, los servicios que haremos después darían error.
    provideHttpClient(
      withInterceptors([jwtInterceptor])
    )
  ]
};
