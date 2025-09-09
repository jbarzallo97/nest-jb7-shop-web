import { HttpEvent, HttpEventType, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Observable, tap } from "rxjs";

export function loggingInterceptor(): HttpInterceptor {
  return {
    intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
      return next.handle(req).pipe(
        tap(event => {
          if (event.type === HttpEventType.Response) {
            console.log(req.url, 'returned a response with status', event.status);
          }
        })
      );
    }
  };
}