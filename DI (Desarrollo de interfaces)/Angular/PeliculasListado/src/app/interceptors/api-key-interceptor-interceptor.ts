import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const apiKeyInterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  if (!req.url.startsWith('https://api.themoviedb.org/3')) {
    return next(req);
  }

  const reqWithApiKey = req.clone({
    setParams: {
      api_key: environment.tmdbApiKey,
    },
  });

  return next(reqWithApiKey);
};
