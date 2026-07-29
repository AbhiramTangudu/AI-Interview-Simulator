import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-interview-permission',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './interview-permission.html',
  styleUrl: './interview-permission.css',
})
export class InterviewPermission {
  public interviewService = inject(InterviewService);
  public isTestingAudio = signal<boolean>(false);

  testMic(): void {
    this.isTestingAudio.set(true);
    setTimeout(() => {
      this.isTestingAudio.set(false);
    }, 3000);
  }

  onEnterRoom(): void {
    this.interviewService.setStep('LIVE');
  }

  onBack(): void {
    this.interviewService.setStep('INSTRUCTIONS');
  }
}
