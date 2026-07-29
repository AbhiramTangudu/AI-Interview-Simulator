import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../../../features/dashboard/components/sidebar/sidebar';
import { TopNavbar } from '../../../features/dashboard/components/top-navbar/top-navbar';

@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Sidebar, TopNavbar],
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.css',
})
export class AppLayout {
  public isCollapsed = signal<boolean>(false);
  public isMobileOpen = signal<boolean>(false);

  toggleCollapse(): void {
    this.isCollapsed.update((val) => !val);
  }

  toggleMobile(): void {
    this.isMobileOpen.update((val) => !val);
  }

  closeMobile(): void {
    this.isMobileOpen.set(false);
  }
}
