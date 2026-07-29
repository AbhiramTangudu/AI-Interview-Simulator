import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'success' | 'info' | 'warning';
}

@Component({
  selector: 'app-notification-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification-panel.html',
  styleUrl: './notification-panel.css',
})
export class NotificationPanel {
  @Output() closePanel = new EventEmitter<void>();

  public notifications = signal<NotificationItem[]>([
    {
      id: 'notif_1',
      title: 'AI Resume Analysis Complete',
      message: 'Your ATS score improved by +4% following recent formatting fixes.',
      time: '10 mins ago',
      read: false,
      type: 'success',
    },
    {
      id: 'notif_2',
      title: 'Google Mock Interview Ready',
      message: 'System Design room for Google L4 Sr. Engineer is waiting for you.',
      time: '1 hour ago',
      read: false,
      type: 'info',
    },
    {
      id: 'notif_3',
      title: '5-Day Streak Unlocked! 🎉',
      message: 'Congratulations! You have maintained a 5-day continuous practice streak.',
      time: '1 day ago',
      read: false,
      type: 'warning',
    },
  ]);

  markAllAsRead(): void {
    this.notifications.update((items) =>
      items.map((item) => ({ ...item, read: true }))
    );
  }
}
