import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { apiKeyInterceptorInterceptor } from './interceptors/api-key-interceptor-interceptor';
import { languageInterceptor } from './interceptors/language-interceptor-interceptor';
import { provideAnimations } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([apiKeyInterceptorInterceptor, languageInterceptor])),
    provideAnimations(),
    importProvidersFrom(NgbModule)
  ],
};

