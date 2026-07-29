import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface AiInsightItem {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  icon: string;
}

@Component({
  selector: 'app-ai-insights',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-insights.html',
  styleUrl: './ai-insights.css',
})
export class AiInsights {
  public insights: AiInsightItem[] = [
    {
      id: 'ins_1',
      title: 'Communication level up!',
      description: 'Your speech clarity and confidence score improved by 8% this week. Keep pausing briefly instead of using filler words.',
      category: 'Speech & Tone',
      priority: 'Low',
      icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
    },
    {
      id: 'ins_2',
      title: 'Practice DSA this week',
      description: 'Strengthen dynamic programming arrays & binary tree traversals to qualify for the next Google & Amazon hiring rounds.',
      category: 'Coding DSA',
      priority: 'High',
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    },
    {
      id: 'ins_3',
      title: 'Revise system design trade-offs',
      description: 'Practice cache consistency & database replication latency. Your system design scores were slightly below target values yesterday.',
      category: 'System Design',
      priority: 'Medium',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    },
  ];

  public readiness = [
    { name: 'Google Target Round', score: 72, color: 'bg-cyan-500 shadow-cyan-500/20' },
    { name: 'Amazon Leadership & Tech', score: 84, color: 'bg-amber-500 shadow-amber-500/20' },
    { name: 'Microsoft Technical', score: 67, color: 'bg-indigo-500 shadow-indigo-500/20' }
  ];
}
