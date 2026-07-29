import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoogleAuthService } from '../../services/google-auth.service';

@Component({
  selector: 'app-google-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './google-button.html',
  styleUrl: './google-button.css',
})
export class GoogleButton {
  @Input() buttonText: string = 'Continue with Google';
  @Output() googleClick = new EventEmitter<void>();

  public googleAuthService = inject(GoogleAuthService);

  onGoogleSignIn(): void {
    if (this.googleAuthService.isGoogleLoading()) return;
    this.googleClick.emit();
    this.googleAuthService.signInWithGoogle().subscribe({
      next: (res) => {
        console.log('Google Auth Placeholder Triggered:', res);
      },
      error: (err) => console.error('Google Auth Error:', err),
    });
  }
}
