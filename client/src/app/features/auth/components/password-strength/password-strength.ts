import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PasswordRule {
  label: string;
  passed: boolean;
}

@Component({
  selector: 'app-password-strength',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './password-strength.html',
  styleUrl: './password-strength.css',
})
export class PasswordStrength implements OnChanges {
  @Input() password: string = '';

  public score: number = 0;
  public label: string = 'Weak';
  public colorClass: string = 'bg-rose-500';
  public textClass: string = 'text-rose-400';

  public rules: PasswordRule[] = [
    { label: 'At least 8 characters', passed: false },
    { label: 'Uppercase & Lowercase letter', passed: false },
    { label: 'At least one number (0-9)', passed: false },
    { label: 'At least one special character', passed: false },
  ];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['password']) {
      this.evaluateStrength();
    }
  }

  private evaluateStrength(): void {
    const val = this.password || '';

    this.rules[0].passed = val.length >= 8;
    this.rules[1].passed = /[A-Z]/.test(val) && /[a-z]/.test(val);
    this.rules[2].passed = /[0-9]/.test(val);
    this.rules[3].passed = /[!@#$%^&*(),.?":{}|<>]/.test(val);

    const passedCount = this.rules.filter((r) => r.passed).length;

    if (!val) {
      this.score = 0;
      this.label = 'Weak';
      this.colorClass = 'bg-slate-700';
      this.textClass = 'text-slate-500';
      return;
    }

    this.score = passedCount;

    switch (passedCount) {
      case 0:
      case 1:
        this.label = 'Weak';
        this.colorClass = 'bg-rose-500';
        this.textClass = 'text-rose-400';
        break;
      case 2:
        this.label = 'Fair';
        this.colorClass = 'bg-amber-500';
        this.textClass = 'text-amber-400';
        break;
      case 3:
        this.label = 'Strong';
        this.colorClass = 'bg-cyan-500';
        this.textClass = 'text-cyan-400';
        break;
      case 4:
        this.label = 'Excellent';
        this.colorClass = 'bg-emerald-500';
        this.textClass = 'text-emerald-400';
        break;
    }
  }
}
