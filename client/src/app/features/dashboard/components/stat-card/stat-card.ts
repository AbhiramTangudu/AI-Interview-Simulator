import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCard implements OnInit {
  @Input() title = '';
  @Input() value = '';
  @Input() change = '';
  @Input() isPositive = true;
  @Input() icon = '';
  @Input() accentColor: 'cyan' | 'indigo' | 'purple' | 'emerald' | 'amber' | 'pink' = 'cyan';

  public animatedValue = '';

  ngOnInit(): void {
    this.animate();
  }

  private animate(): void {
    const matches = this.value.match(/\d+/);
    if (!matches) {
      this.animatedValue = this.value;
      return;
    }
    const targetNum = parseInt(matches[0], 10);
    
    // Split value into parts around the first number found (e.g. "Streak: 5 Days" -> ["Streak: ", " Days"])
    const numString = matches[0];
    const firstIndex = this.value.indexOf(numString);
    const prefix = this.value.substring(0, firstIndex);
    const suffix = this.value.substring(firstIndex + numString.length);

    const duration = 1200;
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad
      
      const current = Math.floor(easeProgress * targetNum);
      this.animatedValue = `${prefix}${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this.animatedValue = this.value;
      }
    };
    
    requestAnimationFrame(step);
  }
}
