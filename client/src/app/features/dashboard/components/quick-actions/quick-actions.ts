import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface ActionCard {
  title: string;
  description: string;
  route: string;
  badge?: string;
  gradientClass: string;
  icon: string;
}

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './quick-actions.html',
  styleUrl: './quick-actions.css',
})
export class QuickActions {
  public actions: ActionCard[] = [
    {
      title: 'Start AI Interview',
      description: 'Practice HR, System Design & Live Voice rounds with real-time feedback',
      route: '/interview',
      badge: 'Popular',
      gradientClass: 'from-cyan-500/20 via-indigo-500/20 to-purple-500/10 border-cyan-500/30 hover:border-cyan-400',
      icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
    },
    {
      title: 'Upload Resume',
      description: 'Analyze your CV against job descriptions and boost your ATS ranking score',
      route: '/resume',
      badge: 'New AI v2',
      gradientClass: 'from-indigo-500/20 via-purple-500/20 to-slate-900 border-indigo-500/30 hover:border-indigo-400',
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    },
    {
      title: 'Coding Round',
      description: 'Solve LeetCode-style DSA challenges under time constraints with AI code review',
      route: '/coding',
      gradientClass: 'from-purple-500/20 via-pink-500/20 to-slate-900 border-purple-500/30 hover:border-purple-400',
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    },
    {
      title: 'View Analytics Reports',
      description: 'Track confidence trends, filler words count, and technical proficiency breakdown',
      route: '/reports',
      gradientClass: 'from-emerald-500/20 via-teal-500/20 to-slate-900 border-emerald-500/30 hover:border-emerald-400',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    },
  ];
}
