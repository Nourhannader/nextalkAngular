import { Inject } from '@angular/core';
import { HttpInterceptorFn,HttpContextToken, } from '@angular/common/http';
import {catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';


export const AUTH_RETRIED = new HttpContextToken<boolean>(() => false);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = Inject(AuthService);
  const router = Inject(Router);
  
  const isAuthEndpoint =
    /\/auth\/(login|register|refresh|logout|logout-all)$/i
      .test(req.url);

  const token = authService.token;
  const authRequest =
    token && !isAuthEndpoint
      ? req.clone({
          setHeaders: {Authorization: `Bearer ${token}`},
          withCredentials: true
        })
      : req.clone({
          withCredentials: true
        });



   return next(authRequest).pipe(
    catchError(error => {
      if (
        error.status !== 401 ||
        isAuthEndpoint ||
        req.context.get(AUTH_RETRIED)) {
        return throwError(() => error);
      }

      return authService.refreshToken().pipe(
        switchMap(newToken => {
          const retryRequest = req.clone({
            setHeaders: {Authorization: `Bearer ${newToken}`},
            withCredentials: true,
            context: req.context.set(AUTH_RETRIED, true)
          });
          return next(retryRequest);
        }),
        catchError(refreshError => {
          authService.clearSession();
          void router.navigate(['/auth/login']);
          return throwError(() => refreshError);
        })
      );
    })
  );
};
