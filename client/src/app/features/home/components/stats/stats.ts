import { Component, OnInit, ElementRef, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats implements OnInit, OnDestroy {
  studentsCount = 0;
  placementSuccess = 0;
  mockInterviewsCount = 0;
  companiesCount = 0;

  private elementRef = inject(ElementRef);
  private observer?: IntersectionObserver;
  private animated = false;

  ngOnInit(): void {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.animated) {
            this.animated = true;
            this.startAnimations();
            this.observer?.disconnect();
          }
        });
      }, { threshold: 0.1 });

      this.observer.observe(this.elementRef.nativeElement);
    } else {
      // Fallback fallback if IntersectionObserver is not supported/rendered server-side
      this.startAnimations();
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private startAnimations(): void {
    this.animateValue('studentsCount', 1000, 2000);
    this.animateValue('placementSuccess', 95, 2000);
    this.animateValue('mockInterviewsCount', 5000, 2000);
    this.animateValue('companiesCount', 100, 2000);
  }

  private animateValue(prop: 'studentsCount' | 'placementSuccess' | 'mockInterviewsCount' | 'companiesCount', target: number, duration: number) {
    const startTime = performance.now();
    
    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutQuad
      const easeProgress = progress * (2 - progress);
      
      this[prop] = Math.floor(easeProgress * target);
      
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this[prop] = target;
      }
    };
    
    requestAnimationFrame(step);
  }
}
