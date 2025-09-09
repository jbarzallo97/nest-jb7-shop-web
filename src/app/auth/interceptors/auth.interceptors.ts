import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

export function authInterceptor(): HttpInterceptor {
  return {
    intercept(
      req: HttpRequest<unknown>,
      next: HttpHandler
    ): Observable<HttpEvent<unknown>> {
      const token = localStorage.getItem('token');

      if (!token) {
        return next.handle(req);
      }

      const newReq = req.clone({
        headers: req.headers.append('Authorization', `Bearer ${token}`),
      });
      return next.handle(newReq);
    }
  };
}
