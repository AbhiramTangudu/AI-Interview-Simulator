import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-transcript-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transcript-panel.html',
  styleUrl: './transcript-panel.css',
})
export class TranscriptPanel {
  public interviewService = inject(InterviewService);
  public inputSpeechText = signal<string>('');

  sendMockAnswer(): void {
    const text = this.inputSpeechText().trim();
    if (text) {
      this.interviewService.addCandidateSpeech(text);
      this.inputSpeechText.set('');
    }
  }

  sendSampleAnswer(): void {
    const sample = 'For distributed rate limiting, I would deploy a Redis cluster using the Token Bucket algorithm. We use Lua scripts to execute bucket refill and token deduction atomically, ensuring sub-millisecond execution and preventing race conditions across multi-region API gateways.';
    this.interviewService.addCandidateSpeech(sample);
  }
}
