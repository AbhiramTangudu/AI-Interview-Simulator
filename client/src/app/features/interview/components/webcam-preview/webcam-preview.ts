import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-webcam-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './webcam-preview.html',
  styleUrl: './webcam-preview.css',
})
export class WebcamPreview {
  public interviewService = inject(InterviewService);
}
