import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';

export interface AchievementBadge {
  emoji: string;
  title: string;
  desc: string;
  unlocked: boolean;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, ThemeToggleComponent],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public authService = inject(AuthService);

  // Tab: 'profile' | 'settings'
  public activeTab = signal<'profile' | 'settings'>('profile');

  // Profile Form States
  public profileName = signal<string>('Abhiram Tangudu');
  public profileEmail = signal<string>('abhiram@test.com');
  public university = signal<string>('State University of Technology');
  public preferredRoles = signal<string>('Full Stack Engineer, Frontend Engineer');
  public preferredCompanies = signal<string>('Google, Amazon, Microsoft');
  public skillsText = signal<string>('Angular, React, Node.js, TypeScript, MongoDB, Git');
  public experienceLevel = signal<string>('Entry Level (0-2 yrs)');

  // Settings Form States
  public notifyEmail = signal<boolean>(true);
  public notifyPush = signal<boolean>(true);
  public systemLanguage = signal<string>('English');
  public isPublicProfile = signal<boolean>(false);

  // Actions states
  public isSaving = signal<boolean>(false);
  public saveSuccess = signal<boolean>(false);
  public showDeleteModal = signal<boolean>(false);

  // Milestone Achievements
  public achievements: AchievementBadge[] = [
    { emoji: '🎓', title: 'First Interview', desc: 'Completed inaugural live mock run', unlocked: true },
    { emoji: '🔥', title: '7-Day Streak', desc: 'Practiced daily for 7 days', unlocked: true },
    { emoji: '💬', title: '50 Qs Answered', desc: '50 questions calibrated', unlocked: false },
    { emoji: '📄', title: 'Resume Expert', desc: 'ATS ranking score > 85%', unlocked: true },
    { emoji: '🎙️', title: 'Communication Pro', desc: 'Filler word index < 2%', unlocked: true },
    { emoji: '🏆', title: 'Interview Master', desc: 'Score > 90% in 5 rounds', unlocked: false }
  ];

  ngOnInit(): void {
    // Route segment checks to determine initial active tab
    this.route.url.subscribe((urlSegments) => {
      const path = urlSegments[0]?.path;
      if (path === 'settings') {
        this.activeTab.set('settings');
      } else {
        this.activeTab.set('profile');
      }
    });

    // Populate active user details if logged in
    const user = this.authService.currentUser();
    if (user) {
      this.profileName.set(user.name);
      this.profileEmail.set(user.email);
    }
  }

  public setTab(tab: 'profile' | 'settings'): void {
    this.activeTab.set(tab);
  }

  public saveProfile(): void {
    this.isSaving.set(true);
    this.saveSuccess.set(false);

    setTimeout(() => {
      this.isSaving.set(false);
      this.saveSuccess.set(true);
      
      // Update global user model if relevant
      const user = this.authService.currentUser();
      if (user) {
        user.name = this.profileName();
      }

      // Hide save indicator after delay
      setTimeout(() => {
        this.saveSuccess.set(false);
      }, 2000);
    }, 800);
  }

  public triggerDeleteAccount(): void {
    this.showDeleteModal.set(true);
  }

  public confirmDelete(): void {
    this.showDeleteModal.set(false);
    alert('Account deletion simulated successfully on frontend.');
    this.onLogout();
  }

  public onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
