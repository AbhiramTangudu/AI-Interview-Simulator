import { Injectable, signal } from '@angular/core';
import { Observable, of, interval } from 'rxjs';
import { map, take, tap } from 'rxjs/operators';
import {
  ResumeFile,
  AtsScore,
  SkillsData,
  StrengthCategory,
  AiSuggestionItem,
  ResumeHistoryItem,
} from '../interfaces/resume.models';

@Injectable({
  providedIn: 'root',
})
export class ResumeService {
  public activeResume = signal<ResumeFile | null>({
    id: 'res_001',
    name: 'Resume_Abhiram_SoftwareEngineer_v3.pdf',
    size: '2.4 MB',
    uploadDate: '2026-07-20 (Today)',
    status: 'uploaded',
  });

  public isUploading = signal<boolean>(false);
  public uploadProgress = signal<number>(0);

  public atsScore = signal<AtsScore>({
    overall: 91,
    status: 'Excellent',
    keywordMatch: 92,
    formattingScore: 95,
    impactMetricsScore: 82,
  });

  public skillsData = signal<SkillsData>({
    technical: ['Angular', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Git'],
    soft: ['Communication', 'Leadership', 'Problem Solving', 'Agile Teamwork'],
    missing: ['Docker', 'AWS', 'Redis', 'CI/CD Pipelines', 'GraphQL', 'Microservices'],
  });

  public strengthCategories = signal<StrengthCategory[]>([
    { name: 'Projects', score: 92, status: 'Strong' },
    { name: 'Skills', score: 94, status: 'Outstanding' },
    { name: 'Experience', score: 85, status: 'Good' },
    { name: 'Leadership', score: 80, status: 'Good' },
    { name: 'Achievements', score: 78, status: 'Needs Improvement' },
    { name: 'Technical Depth', score: 89, status: 'Strong' },
    { name: 'Communication', score: 91, status: 'Excellent' },
  ]);

  public sectionAnalysis = signal<any[]>([
    { name: 'Professional Summary', status: 'Good', score: 85, suggestion: 'Add targeted cloud/DevOps keywords.' },
    { name: 'Education', status: 'Excellent', score: 90, suggestion: 'Consistent details. No updates needed.' },
    { name: 'Experience', status: 'Excellent', score: 92, suggestion: 'Add quantifiable action verbs to your internships.' },
    { name: 'Projects', status: 'Strong', score: 88, suggestion: 'Ensure all GitHub repository links are clickable.' },
    { name: 'Skills', status: 'Outstanding', score: 94, suggestion: 'Excellent tool list, add container orchestration.' },
    { name: 'Certifications', status: 'Needs Enhancement', score: 75, suggestion: 'Include cloud platform certifications (AWS/GCP).' }
  ]);

  public aiSuggestions = signal<AiSuggestionItem[]>([
    {
      id: 'sug_1',
      title: 'Add Measurable Impact & Metrics',
      description: 'Quantify achievements in your Node.js backend project (e.g. "Reduced API query response latency by 40% using Redis caching").',
      category: 'Impact',
      severity: 'High',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    },
    {
      id: 'sug_2',
      title: 'Highlight Cloud & DevOps Skills',
      description: 'Include AWS S3 or Docker containerization keywords to match 90%+ senior job descriptions.',
      category: 'Skills',
      severity: 'High',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    },
    {
      id: 'sug_3',
      title: 'Improve Project Bullet Framework',
      description: 'Format experience bullets using the Action Verb + Task + Quantifiable Result formula.',
      category: 'Formatting',
      severity: 'Medium',
      icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
    },
    {
      id: 'sug_4',
      title: 'Highlight Leadership & Mentorship',
      description: 'Emphasize mentoring junior developers or leading hackathon teams.',
      category: 'Leadership',
      severity: 'Low',
      icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
    },
  ]);

  public history = signal<ResumeHistoryItem[]>([
    {
      id: 'h_1',
      fileName: 'Resume_Final.pdf',
      score: 91,
      uploadDate: 'Just Now',
      size: '2.4 MB',
      isCurrent: true,
    },
    {
      id: 'h_2',
      fileName: 'Resume_v2.pdf',
      score: 89,
      uploadDate: 'Today',
      size: '2.1 MB',
      isCurrent: false,
    },
    {
      id: 'h_3',
      fileName: 'Resume_v1.pdf',
      score: 82,
      uploadDate: 'Yesterday',
      size: '1.8 MB',
      isCurrent: false,
    },
  ]);

  uploadFile(file: File): Observable<number> {
    this.isUploading.set(true);
    this.uploadProgress.set(0);

    return interval(150).pipe(
      take(11),
      map((step) => step * 10),
      tap((prog) => {
        this.uploadProgress.set(prog);
        if (prog === 100) {
          setTimeout(() => {
            this.isUploading.set(false);
            const newResume: ResumeFile = {
              id: 'res_' + Date.now(),
              name: file.name,
              size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
              uploadDate: 'Just now',
              status: 'uploaded',
            };
            this.activeResume.set(newResume);
          }, 300);
        }
      })
    );
  }

  removeActiveResume(): void {
    this.activeResume.set(null);
  }
}
