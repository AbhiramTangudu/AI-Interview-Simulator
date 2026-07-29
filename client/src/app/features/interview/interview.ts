import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewSetup } from './components/interview-setup/interview-setup';
import { InterviewInstructions } from './components/interview-instructions/interview-instructions';
import { InterviewPermission } from './components/interview-permission/interview-permission';
import { InterviewLive } from './components/interview-live/interview-live';
import { InterviewService } from './services/interview.service';

@Component({
  selector: 'app-interview',
  standalone: true,
  imports: [
    CommonModule,
    InterviewSetup,
    InterviewInstructions,
    InterviewPermission,
    InterviewLive,
  ],
  templateUrl: './interview.html',
  styleUrl: './interview.css',
})
export class Interview {
  public interviewService = inject(InterviewService);
}
