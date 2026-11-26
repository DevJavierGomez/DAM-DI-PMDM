import { HttpInterceptorFn } from '@angular/common/http';

export const languageInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('https://api.themoviedb.org/3')) {
    return next(req);
  }

  const reqWithLanguage = req.clone({
    setParams: {
      language: 'es-ES',
    },
  });

  return next(reqWithLanguage);
};
