// auth.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, filter, switchMap, take } from 'rxjs/operators';
import { AuthService } from './Service/auth-service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private refreshSubject = new BehaviorSubject<string | null>(null);

  constructor(private auth: AuthService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const token = this.auth.getToken();

    // استثني مسار /refresh-token علشان ما يدخلش في loop
    const isRefresh = req.url.includes('/refresh-token');

    let authReq = req;
    if (token && !isRefresh) {
      authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      });
    }

    return next.handle(authReq).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401 && !isRefresh) {
          // التوكن منتهي → جرب refresh
          return this.handle401(authReq, next);
        }
        return throwError(() => err);
      })
    );
  }

  private handle401(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshSubject.next(null);

      return this.auth.refresh().pipe(
        switchMap((res: any) => {
          this.isRefreshing = false;
          // خزّن التوكنات الجديدة
          this.auth.storeTokens(res.token, res.refreshToken);

          this.refreshSubject.next(res.token);

          const retryReq = req.clone({
            setHeaders: { Authorization: `Bearer ${res.token}` },
          });
          return next.handle(retryReq);
        }),
        catchError((err) => {
          this.isRefreshing = false;
          this.auth.clear(); // مسح كل حاجة
          return throwError(() => err);
        })
      );
    } else {
      // لو فيه refresh جاري → انتظر
      return this.refreshSubject.pipe(
        filter((t) => t != null),
        take(1),
        switchMap((newToken) => {
          const retryReq = req.clone({
            setHeaders: { Authorization: `Bearer ${newToken}` as string },
          });
          return next.handle(retryReq);
        })
      );
    }
  }
}
