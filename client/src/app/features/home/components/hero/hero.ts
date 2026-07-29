import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit, OnDestroy {
  // AI Status State: 'Thinking' | 'Listening' | 'Evaluating'
  public aiStatus = signal<'Thinking' | 'Listening' | 'Evaluating'>('Thinking');

  // Typed output variables
  public displayedQuestion = signal<string>('');
  public displayedTranscript = signal<string>('');

  // Performance Score metrics
  public techScore = signal<number>(0);
  public commScore = signal<number>(0);
  public confScore = signal<number>(0);
  public eyeScore = signal<number>(0);

  // Timer mock state
  public timeSeconds = signal<number>(135); // 02:15
  public formattedTime = signal<string>('02:15');

  // Full texts for mock simulation
  private fullQuestion = 'Tell me about yourself and your background.';
  private fullTranscript = 'I am Abhiram and I am currently building premium full stack applications. I specialize in Angular, Node.js, and scaling AI interview simulations with modern web aesthetics...';

  // Intervals and Timeouts
  private mainLoopTimeout?: any;
  private typingInterval?: any;
  private transcriptInterval?: any;
  private timerInterval?: any;
  private scoreIntervals: any[] = [];

  ngOnInit(): void {
    this.startTimer();
    this.runSimulationCycle();
  }

  ngOnDestroy(): void {
    this.clearAllIntervals();
  }

  private startTimer(): void {
    this.timerInterval = setInterval(() => {
      this.timeSeconds.update((s) => (s > 0 ? s - 1 : 135));
      const m = Math.floor(this.timeSeconds() / 60).toString().padStart(2, '0');
      const sec = (this.timeSeconds() % 60).toString().padStart(2, '0');
      this.formattedTime.set(`${m}:${sec}`);
    }, 1000);
  }

  private runSimulationCycle(): void {
    this.clearCycleIntervals();

    // 1. Reset all state values
    this.aiStatus.set('Thinking');
    this.displayedQuestion.set('');
    this.displayedTranscript.set('');
    this.techScore.set(0);
    this.commScore.set(0);
    this.confScore.set(0);
    this.eyeScore.set(0);

    // 2. Type out AI Question
    let qIdx = 0;
    this.typingInterval = setInterval(() => {
      if (qIdx < this.fullQuestion.length) {
        this.displayedQuestion.update((t) => t + this.fullQuestion[qIdx]);
        qIdx++;
      } else {
        clearInterval(this.typingInterval);
        
        // After question is typed, wait 1s, then switch status to Listening and start transcript typing
        this.mainLoopTimeout = setTimeout(() => {
          this.aiStatus.set('Listening');
          this.startTranscriptTyping();
        }, 1000);
      }
    }, 30);
  }

  private startTranscriptTyping(): void {
    const words = this.fullTranscript.split(' ');
    let wordIdx = 0;

    this.transcriptInterval = setInterval(() => {
      if (wordIdx < words.length) {
        this.displayedTranscript.update((t) => (t ? t + ' ' : '') + words[wordIdx]);
        wordIdx++;
      } else {
        clearInterval(this.transcriptInterval);

        // After transcript is typed, wait 1s, switch status to Evaluating and score
        this.mainLoopTimeout = setTimeout(() => {
          this.aiStatus.set('Evaluating');
          this.animateScores();
        }, 1000);
      }
    }, 150); // type word-by-word
  }

  private animateScores(): void {
    this.animateSingleScore('techScore', 89, 1200);
    this.animateSingleScore('commScore', 91, 1400);
    this.animateSingleScore('confScore', 87, 1600);
    this.animateSingleScore('eyeScore', 92, 1800);

    // Keep the final scored state visible for 6 seconds, then repeat the loop
    this.mainLoopTimeout = setTimeout(() => {
      this.runSimulationCycle();
    }, 7500);
  }

  private animateSingleScore(sig: 'techScore' | 'commScore' | 'confScore' | 'eyeScore', target: number, duration: number): void {
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease-out
      
      this[sig].set(Math.floor(easeProgress * target));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        this[sig].set(target);
      }
    };
    requestAnimationFrame(animate);
  }

  private clearCycleIntervals(): void {
    if (this.typingInterval) clearInterval(this.typingInterval);
    if (this.transcriptInterval) clearInterval(this.transcriptInterval);
    if (this.mainLoopTimeout) clearTimeout(this.mainLoopTimeout);
  }

  private clearAllIntervals(): void {
    this.clearCycleIntervals();
    if (this.timerInterval) clearInterval(this.timerInterval);
  }
}
