import { Injectable, signal } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import {
  User,
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from '../interfaces/auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Reactive Signal holding current user state
  public currentUser = signal<User | null>(this.getStoredUser());
  public isAuthenticated = signal<boolean>(!!this.getStoredUser());
  public isLoading = signal<boolean>(false);

  private getStoredUser(): User | null {
    try {
      const data = localStorage.getItem('spirit_ai_user');
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  login(payload: LoginPayload): Observable<{ user: User; token: string }> {
    this.isLoading.set(true);

    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: 'Abhiram',
      email: payload.email,
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + payload.email,
      createdAt: new Date().toISOString(),
    };

    const mockToken = 'mock_jwt_access_token_' + Date.now();

    return of({ user: mockUser, token: mockToken }).pipe(
      delay(1000), // Simulate network latency
      tap(({ user, token }) => {
        this.isLoading.set(false);
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
        if (payload.rememberMe) {
          localStorage.setItem('spirit_ai_user', JSON.stringify(user));
          localStorage.setItem('spirit_ai_token', token);
        }
      })
    );
  }

  register(payload: RegisterPayload): Observable<{ user: User; token: string }> {
    this.isLoading.set(true);

    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: payload.name,
      email: payload.email,
      college: payload.college,
      branch: payload.branch,
      graduationYear: payload.graduationYear,
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + payload.email,
      createdAt: new Date().toISOString(),
    };

    const mockToken = 'mock_jwt_access_token_' + Date.now();

    return of({ user: mockUser, token: mockToken }).pipe(
      delay(1200),
      tap(({ user, token }) => {
        this.isLoading.set(false);
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
        localStorage.setItem('spirit_ai_user', JSON.stringify(user));
        localStorage.setItem('spirit_ai_token', token);
      })
    );
  }

  forgotPassword(payload: ForgotPasswordPayload): Observable<{ success: boolean; message: string }> {
    this.isLoading.set(true);
    return of({
      success: true,
      message: `Password reset link sent to ${payload.email}`,
    }).pipe(
      delay(1000),
      tap(() => this.isLoading.set(false))
    );
  }

  resetPassword(payload: ResetPasswordPayload): Observable<{ success: boolean; message: string }> {
    this.isLoading.set(true);
    return of({
      success: true,
      message: 'Your password has been successfully reset.',
    }).pipe(
      delay(1000),
      tap(() => this.isLoading.set(false))
    );
  }

  logout(): void {
    localStorage.removeItem('spirit_ai_user');
    localStorage.removeItem('spirit_ai_token');
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }
}
