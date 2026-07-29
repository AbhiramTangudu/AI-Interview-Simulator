import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-resume-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume-history.html',
  styleUrl: './resume-history.css',
})
export class ResumeHistory {
  public resumeService = inject(ResumeService);

  reanalyze(id: string): void {
    console.log('Re-analyzing resume history item:', id);
  }
}
