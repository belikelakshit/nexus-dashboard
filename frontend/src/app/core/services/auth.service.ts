// ============================================================
// Nexus Dashboard - Auth Service
// Handles login, token storage, and user state
// ============================================================

import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, throwError, catchError } from 'rxjs';
import { ApiResponse, LoginRequest, LoginResponse, User, AuthState } from '../../shared/models/user.model';

const API_BASE = 'http://localhost:3000/api';
const TOKEN_KEY = 'nexus_token';
const USER_KEY  = 'nexus_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Reactive signal for auth state
  readonly authState = signal<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });

  constructor(private http: HttpClient, private router: Router) {
    this.restoreSession();
  }

  /** Attempt login — calls POST /api/auth/login */
  login(credentials: LoginRequest): Observable<ApiResponse<LoginResponse>> {
    return this.http.post<ApiResponse<LoginResponse>>(`${API_BASE}/auth/login`, credentials).pipe(
      tap((res) => {
        if (res.success && res.data) {
          this.persistSession(res.data.token, res.data.user);
        }
      }),
      catchError((err) => throwError(() => err))
    );
  }

  /** Clear session and navigate to login */
  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.authState.set({ user: null, token: null, isAuthenticated: false });
    this.router.navigate(['/login']);
  }

  get token(): string | null {
    return this.authState().token;
  }

  get currentUser(): User | null {
    return this.authState().user;
  }

  get isAuthenticated(): boolean {
    return this.authState().isAuthenticated;
  }

  get isAdmin(): boolean {
    return this.authState().user?.role === 'admin';
  }

  // ── Private Helpers ────────────────────────────────────────

  private persistSession(token: string, user: User): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.authState.set({ token, user, isAuthenticated: true });
  }

  private restoreSession(): void {
    const token = localStorage.getItem(TOKEN_KEY);
    const userJson = localStorage.getItem(USER_KEY);
    if (token && userJson) {
      try {
        const user = JSON.parse(userJson) as User;
        this.authState.set({ token, user, isAuthenticated: true });
      } catch {
        this.logout();
      }
    }
  }
}
