import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeUpload } from './components/resume-upload/resume-upload';
import { ResumePreview } from './components/resume-preview/resume-preview';
import { AtsScoreCard } from './components/ats-score-card/ats-score-card';
import { SkillsBreakdown } from './components/skills-breakdown/skills-breakdown';
import { ResumeStrength } from './components/resume-strength/resume-strength';
import { AiSuggestions } from './components/ai-suggestions/ai-suggestions';
import { ResumeHistory } from './components/resume-history/resume-history';
import { ResumeService } from './services/resume.service';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [
    CommonModule,
    ResumeUpload,
    ResumePreview,
    AtsScoreCard,
    SkillsBreakdown,
    ResumeStrength,
    AiSuggestions,
    ResumeHistory,
  ],
  templateUrl: './resume.html',
  styleUrl: './resume.css',
})
export class Resume {
  public resumeService = inject(ResumeService);
}
