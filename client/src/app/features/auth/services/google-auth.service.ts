import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from '../interfaces/auth.models';

/**
 * Google Authentication Provider Service Placeholder
 * Designed for future Firebase Authentication SDK integration:
 * e.g., import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
 */
@Injectable({
  providedIn: 'root',
})
export class GoogleAuthService {
  public isGoogleLoading = signal<boolean>(false);

  /**
   * Initiates Google Sign-In sequence
   */
  signInWithGoogle(): Observable<{ user: User; token: string }> {
    this.isGoogleLoading.set(true);

    const mockGoogleUser: User = {
      id: 'goog_' + Math.random().toString(36).substring(2, 9),
      name: 'Google User',
      email: 'user.google@gmail.com',
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=google_user',
      createdAt: new Date().toISOString(),
    };

    const mockToken = 'mock_google_oauth_token_' + Date.now();

    return of({ user: mockGoogleUser, token: mockToken }).pipe(
      delay(1200),
      tap(({ user, token }) => {
        this.isGoogleLoading.set(false);
        localStorage.setItem('spirit_ai_user', JSON.stringify(user));
        localStorage.setItem('spirit_ai_token', token);
      })
    );
  }
}
