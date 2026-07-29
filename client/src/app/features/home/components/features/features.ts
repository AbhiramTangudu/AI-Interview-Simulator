import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FeatureCard {
  icon: string;
  title: string;
  description: string;
  colorClass: string;
  glowClass: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features {
  features: FeatureCard[] = [
    {
      icon: 'fa-solid fa-file-shield',
      title: 'Resume Analyzer',
      description: 'Upload your resume to get instant ATS optimization tips, keyword suggestions, and candidate score alignments.',
      colorClass: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      glowClass: 'group-hover:shadow-cyan-500/10'
    },
    {
      icon: 'fa-solid fa-robot',
      title: 'AI Interview',
      description: 'Engage with customized AI hiring managers that dynamically adapt questions based on your background and answers.',
      colorClass: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
      glowClass: 'group-hover:shadow-purple-500/10'
    },
    {
      icon: 'fa-solid fa-microphone-lines',
      title: 'Voice Interview',
      description: 'Practice speak-out responses. The AI tracks tone variations, pronunciation, speed, and use of repetitive filler words.',
      colorClass: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
      glowClass: 'group-hover:shadow-blue-500/10'
    },
    {
      icon: 'fa-solid fa-code',
      title: 'Coding Round',
      description: 'Solve real-time algorithm questions in our code window. Receive detailed feedback on performance and space complexity.',
      colorClass: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
      glowClass: 'group-hover:shadow-pink-500/10'
    },
    {
      icon: 'fa-solid fa-building',
      title: 'Company Specific',
      description: 'Unlock customized interview pipelines engineered to match Google, Amazon, Microsoft, and other enterprise standards.',
      colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      glowClass: 'group-hover:shadow-emerald-500/10'
    },
    {
      icon: 'fa-solid fa-chart-pie',
      title: 'Performance Dashboard',
      description: 'View deep session analytical summaries. Track speech indices, coding accuracy, and role readiness levels.',
      colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      glowClass: 'group-hover:shadow-amber-500/10'
    }
  ];
}
