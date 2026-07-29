import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-resume-strength',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume-strength.html',
  styleUrl: './resume-strength.css',
})
export class ResumeStrength {
  public resumeService = inject(ResumeService);
}
