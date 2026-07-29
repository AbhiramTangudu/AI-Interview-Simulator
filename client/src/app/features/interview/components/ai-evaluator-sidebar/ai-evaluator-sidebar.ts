import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../services/interview.service';

@Component({
  selector: 'app-ai-evaluator-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-evaluator-sidebar.html',
  styleUrl: './ai-evaluator-sidebar.css',
})
export class AiEvaluatorSidebar {
  public interviewService = inject(InterviewService);
}
