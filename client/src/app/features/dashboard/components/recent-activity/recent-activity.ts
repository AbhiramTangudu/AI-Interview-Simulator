import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface ActivitySession {
  id: string;
  company: string;
  logoBg: string;
  role: string;
  type: string;
  score: number;
  duration: string;
  date: string;
  status: 'Completed' | 'In Progress' | 'Scheduled';
}

@Component({
  selector: 'app-recent-activity',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './recent-activity.html',
  styleUrl: './recent-activity.css',
})
export class RecentActivity {
  public sessions: ActivitySession[] = [
    {
      id: 'session_1',
      company: 'Google',
      logoBg: 'from-blue-500 to-red-500',
      role: 'Software Engineer L4',
      type: 'System Design & Speech',
      score: 94,
      duration: '45 mins',
      date: 'Yesterday, 4:30 PM',
      status: 'Completed',
    },
    {
      id: 'session_2',
      company: 'Amazon',
      logoBg: 'from-amber-500 to-orange-600',
      role: 'SDE II Full Stack',
      type: 'Leadership Principles & Coding',
      score: 88,
      duration: '60 mins',
      date: '3 days ago',
      status: 'Completed',
    },
    {
      id: 'session_3',
      company: 'Microsoft',
      logoBg: 'from-blue-600 to-cyan-500',
      role: 'Software Engineer',
      type: 'Behavioral STAR Method',
      score: 91,
      duration: '30 mins',
      date: '5 days ago',
      status: 'Completed',
    },
    {
      id: 'session_4',
      company: 'Infosys',
      logoBg: 'from-sky-400 to-blue-500',
      role: 'System Engineer',
      type: 'General Tech & Coding',
      score: 83,
      duration: '40 mins',
      date: '1 week ago',
      status: 'Completed',
    },
  ];
}
