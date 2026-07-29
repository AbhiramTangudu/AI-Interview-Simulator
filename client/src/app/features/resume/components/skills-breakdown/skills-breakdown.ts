import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-skills-breakdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills-breakdown.html',
  styleUrl: './skills-breakdown.css',
})
export class SkillsBreakdown {
  public resumeService = inject(ResumeService);
}
