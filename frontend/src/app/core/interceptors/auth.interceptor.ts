// ============================================================
// Nexus Dashboard - HTTP Auth Interceptor
// Attaches JWT Bearer token to every outgoing request
// ============================================================

import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth  = inject(AuthService);
  const toast = inject(ToastService);

  // Clone request and add Authorization header if token exists
  const token = auth.token;
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        toast.error('Session expired. Please log in again.');
        auth.logout();
      } else if (error.status === 403) {
        toast.error('Access denied. Insufficient permissions.');
      } else if (error.status === 0) {
        toast.error('Cannot reach server. Is the backend running?');
      }
      return throwError(() => error);
    })
  );
};
