import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StatCard } from './components/stat-card/stat-card';
import { QuickActions } from './components/quick-actions/quick-actions';
import { PerformanceChart } from './components/performance-chart/performance-chart';
import { RecentActivity } from './components/recent-activity/recent-activity';
import { AiInsights } from './components/ai-insights/ai-insights';
import { AuthService } from '../auth/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    StatCard,
    QuickActions,
    PerformanceChart,
    RecentActivity,
    AiInsights,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  public authService = inject(AuthService);

  public stats = [
    {
      title: 'Resume ATS Score',
      value: '89%',
      change: '+4% this week',
      isPositive: true,
      accentColor: 'cyan' as const,
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    },
    {
      title: 'Interview Score',
      value: '91/100',
      change: 'Top 5% candidates',
      isPositive: true,
      accentColor: 'indigo' as const,
      icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
    },
    {
      title: 'Vocal Confidence',
      value: '87%',
      change: 'Fluent flow',
      isPositive: true,
      accentColor: 'emerald' as const,
      icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
    },
    {
      title: 'Practice Streak',
      value: '7 Days 🔥',
      change: 'Streak active',
      isPositive: true,
      accentColor: 'purple' as const,
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    },
    {
      title: 'Avg Response Time',
      value: '45s',
      change: '-5s speedup',
      isPositive: true,
      accentColor: 'amber' as const,
      icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    {
      title: 'Total Interviews',
      value: '12 Sessions',
      change: '3 roles covered',
      isPositive: true,
      accentColor: 'pink' as const,
      icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    },
  ];
}
