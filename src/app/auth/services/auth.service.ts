import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, combineLatest, map, Observable, of, switchMap, tap } from 'rxjs';
import { User } from '../interfaces/user.interface';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { AuthResponse } from '../interfaces/auth-response.interface';

type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';
const baseUrl = environment.baseUrl;

@Injectable({providedIn: 'root'})
export class AuthService {

  private _authStatus = new BehaviorSubject<AuthStatus>('checking');
  private _user = new BehaviorSubject<User | null>(null);
  private _token = new BehaviorSubject<string | null>(localStorage.getItem('token'));

  private _checkStatusTrigger = new BehaviorSubject<void>(undefined);

  constructor(
    private http: HttpClient
  ) {
    // Inicializar el estado de autenticación al crear el servicio
    this.initializeAuth();
  }

  private initializeAuth(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this._token.next(token);
      this.checkAuthStatus().subscribe();
    } else {
      this._authStatus.next('not-authenticated');
    }
  }

  // Computed equivalente a authStatus
  authStatus$: Observable<AuthStatus> = combineLatest([
    this._authStatus.asObservable(),
    this._user.asObservable()
  ]).pipe(
    map(([status, user]) => {
      if (status === 'checking') return 'checking';
      if (user) return 'authenticated';
      return 'not-authenticated';
    })
  );

  // Computed equivalentes a user y token
  user$: Observable<User | null> = this._user.asObservable();
  token$: Observable<string | null> = this._token.asObservable();
  isAdmin$: Observable<boolean> = this._user.pipe(
    map(user => user?.roles?.includes('admin') ?? false)
  );

  login(email: string, password: string): Observable<boolean> {
    return this.http.post<AuthResponse>(`${baseUrl}/auth/login`, {
      email,
      password
    }).pipe(
      tap(resp => this.handleAuthSuccess(resp)),
      map(() => true),
      catchError((error: any) => this.handleAuthError(error))
    );
  }

  checkAuthStatus(): Observable<boolean> {
    const token = localStorage.getItem('token');

    if (!token) {
      this.logout();
      return of(false);
    }

    return this.http.get<AuthResponse>(`${baseUrl}/auth/check-status`)
      .pipe(
        tap(resp => this.handleAuthSuccess(resp)),
        map(() => true),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

    // ✅ Simulación de rxResource
    checkStatusResource$: Observable<boolean> = this._checkStatusTrigger.pipe(
      switchMap(() => this.checkAuthStatus())
    );

    refreshAuthStatus(): void {
      this._checkStatusTrigger.next();
    }


  logout(): void {
    this._user.next(null);
    this._token.next(null);
    this._authStatus.next('not-authenticated');

    localStorage.removeItem('token');
  }

  private handleAuthSuccess(resp: AuthResponse){
    this._user.next(resp.user);
    this._authStatus.next('authenticated');
    this._token.next(resp.token);
    localStorage.setItem('token', resp.token);
  }

  private handleAuthError(error: any) {
    this.logout();
    return of(false);
  }

}
