import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { QuestionCard } from '../question-card/question-card';
import { TranscriptPanel } from '../transcript-panel/transcript-panel';
import { WebcamPreview } from '../webcam-preview/webcam-preview';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-interview-live',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    QuestionCard,
    TranscriptPanel,
    WebcamPreview,
  ],
  templateUrl: './interview-live.html',
  styleUrl: './interview-live.css',
})
export class InterviewLive {
  public interviewService = inject(InterviewService);
  private router = inject(Router);

  // Live controls state
  public isPaused = signal<boolean>(false);
  public isMicActive = signal<boolean>(true);
  public stickyNoteText = signal<string>(
    '- Keep database design models simple.\n- Mention write-heavy vs read-heavy caching differences.\n- Emphasize Redis token bucket rate limit logic.'
  );

  // Keyboard shortcut listener
  @HostListener('window:keydown', ['$event'])
  handleKeyboardShortcuts(event: KeyboardEvent): void {
    const key = event.key.toLowerCase();
    
    // Skip shortcut processing if user is focusing on the notes textarea to allow normal typing
    if (document.activeElement?.tagName === 'TEXTAREA') {
      return;
    }

    if (event.code === 'Space') {
      event.preventDefault();
      this.togglePause();
    } else if (key === 'n') {
      this.nextQuestion();
    } else if (key === 'r') {
      this.repeatQuestion();
    } else if (key === 'escape') {
      this.endInterview();
    }
  }

  get formattedTime(): string {
    const totalSecs = this.interviewService.timeRemainingSeconds();
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  nextQuestion(): void {
    this.interviewService.nextQuestion();
  }

  prevQuestion(): void {
    const activeIdx = this.interviewService.activeQuestionIndex();
    if (activeIdx > 0) {
      this.interviewService.activeQuestionIndex.set(activeIdx - 1);
    }
  }

  repeatQuestion(): void {
    // Re-trigger the typing visualizer by reloading the active question details
    const activeIdx = this.interviewService.activeQuestionIndex();
    this.interviewService.activeQuestionIndex.set(activeIdx);
  }

  togglePause(): void {
    this.isPaused.update((p) => !p);
    if (this.isPaused()) {
      this.interviewService.stopTimer();
    } else {
      this.interviewService.startTimer();
    }
  }

  toggleMic(): void {
    this.isMicActive.update((m) => !m);
  }

  selectQuestion(idx: number): void {
    // Allow navigating back and forth in question navigator
    this.interviewService.activeQuestionIndex.set(idx);
  }

  endInterview(): void {
    this.interviewService.setStep('SETUP');
    this.router.navigate(['/reports']);
  }
}
