import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-interview-instructions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './interview-instructions.html',
  styleUrl: './interview-instructions.css',
})
export class InterviewInstructions {
  public interviewService = inject(InterviewService);
  public hasAgreed = signal<boolean>(false);

  onProceed(): void {
    if (this.hasAgreed()) {
      this.interviewService.setStep('PERMISSIONS');
    }
  }

  onBack(): void {
    this.interviewService.setStep('SETUP');
  }
}
