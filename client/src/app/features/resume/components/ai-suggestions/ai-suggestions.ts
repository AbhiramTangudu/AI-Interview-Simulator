import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-ai-suggestions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-suggestions.html',
  styleUrl: './ai-suggestions.css',
})
export class AiSuggestions {
  public resumeService = inject(ResumeService);
}
