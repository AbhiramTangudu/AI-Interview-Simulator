import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface WorkflowStep {
  stepNumber: string;
  icon: string;
  title: string;
  description: string;
  colorClass: string;
}

@Component({
  selector: 'app-workflow',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './workflow.html',
  styleUrl: './workflow.css',
})
export class Workflow {
  steps: WorkflowStep[] = [
    {
      stepNumber: '01',
      icon: 'fa-solid fa-cloud-arrow-up',
      title: 'Upload Resume',
      description: 'Upload your background profile to configure targets.',
      colorClass: 'from-cyan-500 to-cyan-400 text-cyan-400'
    },
    {
      stepNumber: '02',
      icon: 'fa-solid fa-magnifying-glass-chart',
      title: 'AI Analysis',
      description: 'AI extracts qualifications, stack skills, and role experience gaps.',
      colorClass: 'from-cyan-400 to-blue-500 text-cyan-400'
    },
    {
      stepNumber: '03',
      icon: 'fa-solid fa-wand-magic-sparkles',
      title: 'Generate Questions',
      description: 'Custom questions generated based on target role demands.',
      colorClass: 'from-blue-500 to-indigo-500 text-blue-400'
    },
    {
      stepNumber: '04',
      icon: 'fa-solid fa-comments',
      title: 'Mock Interview',
      description: 'Speak and write solutions in simulated live pressure environments.',
      colorClass: 'from-indigo-500 to-purple-500 text-purple-400'
    },
    {
      stepNumber: '05',
      icon: 'fa-solid fa-circle-check',
      title: 'AI Evaluation',
      description: 'Immediate feedback scoring semantics, grammar, accuracy, and pace.',
      colorClass: 'from-purple-500 to-pink-500 text-purple-400'
    },
    {
      stepNumber: '06',
      icon: 'fa-solid fa-file-invoice',
      title: 'Detailed Report',
      description: 'Receive full performance charts and actionable coaching pointers.',
      colorClass: 'from-pink-500 to-pink-600 text-pink-400'
    }
  ];
}
