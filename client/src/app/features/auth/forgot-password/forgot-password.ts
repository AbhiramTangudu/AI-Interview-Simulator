import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthLayout } from '../components/auth-layout/auth-layout';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    AuthLayout,
  ],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  private fb = inject(FormBuilder);
  public authService = inject(AuthService);

  public isSubmitted = false;
  public submittedEmail = '';
  public errorMessage: string | null = null;

  public forgotForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  onSubmit(): void {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.errorMessage = null;
    this.submittedEmail = this.forgotForm.value.email;

    this.authService.forgotPassword(this.forgotForm.value).subscribe({
      next: () => {
        this.isSubmitted = true;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Failed to send reset link. Please try again.';
      },
    });
  }

  resetState(): void {
    this.isSubmitted = false;
    this.forgotForm.reset();
  }
}
