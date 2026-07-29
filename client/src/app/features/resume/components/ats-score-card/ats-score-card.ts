import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';

interface BreakdownCategory {
  name: string;
  score: number;
  color: string;
}

@Component({
  selector: 'app-ats-score-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ats-score-card.html',
  styleUrl: './ats-score-card.css',
})
export class AtsScoreCard implements OnInit {
  public resumeService = inject(ResumeService);

  public categories = [
    { name: 'Formatting', score: 95, color: 'bg-cyan-500 shadow-cyan-500/20' },
    { name: 'Keywords', score: 92, color: 'bg-indigo-500 shadow-indigo-500/20' },
    { name: 'Projects', score: 88, color: 'bg-purple-500 shadow-purple-500/20' },
    { name: 'Skills', score: 91, color: 'bg-pink-500 shadow-pink-500/20' },
    { name: 'Experience', score: 85, color: 'bg-emerald-500 shadow-emerald-500/20' },
    { name: 'Education', score: 90, color: 'bg-amber-500 shadow-amber-500/20' },
    { name: 'Achievements', score: 78, color: 'bg-rose-500 shadow-rose-500/20' },
    { name: 'Grammar & Typos', score: 96, color: 'bg-teal-500 shadow-teal-500/20' },
  ];

  public animatedCategories: BreakdownCategory[] = [];

  ngOnInit(): void {
    // Copy structures but reset scores to 0 to drive transitions
    this.animatedCategories = this.categories.map((c) => ({
      name: c.name,
      score: 0,
      color: c.color
    }));

    setTimeout(() => {
      this.animateBars();
    }, 150);
  }

  private animateBars(): void {
    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad

      this.animatedCategories.forEach((cat, idx) => {
        const target = this.categories[idx].score;
        cat.score = Math.floor(easeProgress * target);
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Enforce exact values at final step
        this.animatedCategories.forEach((cat, idx) => {
          cat.score = this.categories[idx].score;
        });
      }
    };

    requestAnimationFrame(animate);
  }
}
