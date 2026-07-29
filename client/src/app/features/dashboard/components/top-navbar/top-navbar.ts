import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { NotificationPanel } from '../notification-panel/notification-panel';
import { ThemeService } from '../../../../core/services/theme.service';
import { ThemeToggleComponent } from '../../../../shared/components/theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-top-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, NotificationPanel, ThemeToggleComponent],
  templateUrl: './top-navbar.html',
  styleUrl: './top-navbar.css',
})
export class TopNavbar {
  @Input() isMobileOpen = false;
  @Output() toggleMobile = new EventEmitter<void>();

  private router = inject(Router);
  public authService = inject(AuthService);
  public themeService = inject(ThemeService);

  public isNotificationsOpen = signal<boolean>(false);
  public isProfileMenuOpen = signal<boolean>(false);
  public isSearchFocused = signal<boolean>(false);
  public unreadCount = signal<number>(3);

  toggleNotifications(): void {
    this.isNotificationsOpen.update((val) => !val);
    if (this.isNotificationsOpen()) {
      this.isProfileMenuOpen.set(false);
    }
  }

  toggleProfileMenu(): void {
    this.isProfileMenuOpen.update((val) => !val);
    if (this.isProfileMenuOpen()) {
      this.isNotificationsOpen.set(false);
    }
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
