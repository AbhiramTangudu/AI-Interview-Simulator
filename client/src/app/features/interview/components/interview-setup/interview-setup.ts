import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InterviewService } from '../../services/interview.service';

export interface CompanyCard {
  name: string;
  category: 'product' | 'service' | 'startup' | 'dream';
  badge: string;
  roles: string[];
  logo: string;
}

export interface RoleCard {
  name: string;
  desc: string;
  skills: string;
  difficulty: string;
  salary: string;
}

@Component({
  selector: 'app-interview-setup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './interview-setup.html',
  styleUrl: './interview-setup.css',
})
export class InterviewSetup {
  public interviewService = inject(InterviewService);

  // Stepper tracker: 1 to 5
  public currentWizardStep = signal<number>(1);

  // Search & Filter criteria
  public companySearch = signal<string>('');
  public companyFilter = signal<'all' | 'product' | 'service' | 'startup' | 'dream'>('all');
  public roleSearch = signal<string>('');

  // Selections
  public selectedCompany = signal<CompanyCard | null>(null);
  public selectedRole = signal<RoleCard | null>(null);
  public selectedResume = signal<string>('Resume_Final.pdf');

  // Resume Upload Simulation
  public isUploadingResume = signal<boolean>(false);
  public uploadProgress = signal<number>(0);

  // 15 Companies list
  public companies: CompanyCard[] = [
    { name: 'Google', category: 'dream', badge: 'FAANG Giant', roles: ['Software Engineer', 'AI Engineer'], logo: 'G' },
    { name: 'Microsoft', category: 'product', badge: 'Hiring Fast', roles: ['Frontend Developer', 'Cloud Engineer'], logo: 'MS' },
    { name: 'Amazon', category: 'dream', badge: 'FAANG Giant', roles: ['Backend Developer', 'DevOps Engineer'], logo: 'AMZ' },
    { name: 'Apple', category: 'dream', badge: 'Design Heavy', roles: ['Frontend Developer', 'Software Engineer'], logo: 'APL' },
    { name: 'Meta', category: 'dream', badge: 'AI Innovator', roles: ['React Developer', 'AI Engineer'], logo: 'META' },
    { name: 'Netflix', category: 'product', badge: 'High Comp', roles: ['Full Stack Developer', 'Cloud Engineer'], logo: 'NFLX' },
    { name: 'Adobe', category: 'product', badge: 'Creative SaaS', roles: ['Frontend Developer', 'Angular Developer'], logo: 'ADBE' },
    { name: 'Oracle', category: 'product', badge: 'Enterprise', roles: ['Java Developer', 'Full Stack Developer'], logo: 'ORCL' },
    { name: 'Salesforce', category: 'product', badge: 'SaaS Leader', roles: ['Software Engineer', 'DevOps Engineer'], logo: 'CRM' },
    { name: 'TCS', category: 'service', badge: 'Global IT', roles: ['Java Developer', 'Python Developer'], logo: 'TCS' },
    { name: 'Infosys', category: 'service', badge: 'Digital Prep', roles: ['Angular Developer', 'Frontend Developer'], logo: 'INFY' },
    { name: 'Accenture', category: 'service', badge: 'Consulting', roles: ['Cloud Engineer', 'Data Analyst'], logo: 'ACN' },
    { name: 'Capgemini', category: 'service', badge: 'Europe IT', roles: ['Backend Developer', 'DevOps Engineer'], logo: 'CAP' },
    { name: 'Wipro', category: 'service', badge: 'Enterprise Tech', roles: ['React Developer', 'Full Stack Developer'], logo: 'WIT' },
    { name: 'IBM', category: 'product', badge: 'AI & Research', roles: ['AI Engineer', 'Cyber Security Analyst'], logo: 'IBM' },
  ];

  // 14 Roles list
  public roles: RoleCard[] = [
    { name: 'Software Engineer', desc: 'Build scalable application components and optimize resource pipelines.', skills: 'DS & Algo, System Design, Java/Python', difficulty: 'Hard', salary: '$120K - $160K' },
    { name: 'Frontend Developer', desc: 'Craft responsive visual clients and integrate rest query templates.', skills: 'TypeScript, HTML/CSS, React/Angular', difficulty: 'Medium', salary: '$95K - $130K' },
    { name: 'Backend Developer', desc: 'Design microservices and database orchestration models.', skills: 'Node.js, Express, SQL/NoSQL, REST APIs', difficulty: 'Hard', salary: '$110K - $150K' },
    { name: 'Full Stack Developer', desc: 'Oversee end-to-end design from layouts to data caches.', skills: 'Angular, Node.js, REST APIs, Git', difficulty: 'Hard', salary: '$115K - $155K' },
    { name: 'Angular Developer', desc: 'Construct component hierarchies and manage client stores.', skills: 'TypeScript, Angular CLI, RXJS, Tailwind CSS', difficulty: 'Medium', salary: '$100K - $135K' },
    { name: 'React Developer', desc: 'Maintain layout loops and coordinate hook callbacks.', skills: 'JavaScript, React hooks, Redux, Tailwind', difficulty: 'Medium', salary: '$100K - $135K' },
    { name: 'Node.js Developer', desc: 'Optimize Express routing and query aggregation trees.', skills: 'JavaScript, Node.js, Express, MongoDB', difficulty: 'Medium', salary: '$105K - $140K' },
    { name: 'Python Developer', desc: 'Script query handlers and configure machine data models.', skills: 'Python, Django/FastAPI, Scripting', difficulty: 'Medium', salary: '$105K - $140K' },
    { name: 'Java Developer', desc: 'Build robust enterprise modules and enforce object models.', skills: 'Java, Spring Boot, MySQL, Hibernate', difficulty: 'Hard', salary: '$110K - $145K' },
    { name: 'AI Engineer', desc: 'Deploy neural models and aggregate prompt pipelines.', skills: 'PyTorch, Python, LLMs, NLP Models', difficulty: 'Expert', salary: '$140K - $190K' },
    { name: 'Data Analyst', desc: 'Scrape database tables and build reports visualizations.', skills: 'SQL, Python, Excel, PowerBI', difficulty: 'Easy', salary: '$80K - $105K' },
    { name: 'DevOps Engineer', desc: 'Automate build runs and setup container clusters.', skills: 'Docker, AWS, CI/CD, Kubernetes', difficulty: 'Expert', salary: '$130K - $170K' },
    { name: 'Cyber Security Analyst', desc: 'Audit access keys and maintain database firewalls.', skills: 'Networking, Firewalls, Penetration checks', difficulty: 'Hard', salary: '$115K - $150K' },
    { name: 'Cloud Engineer', desc: 'Configure cloud buckets and deploy virtual servers.', skills: 'AWS, GCP, Terraform, Cloud Security', difficulty: 'Hard', salary: '$120K - $155K' },
  ];

  // Configuration Fields inside interviewService.config()
  public difficulties = ['Easy', 'Medium', 'Hard', 'Expert'];
  public interviewTypes = ['HR', 'Technical', 'Coding', 'Behavioral', 'Mixed'];
  public durations = [15, 30, 45, 60];
  public languages = ['English', 'Hindi', 'Telugu'];
  public communicationStyles = ['Friendly', 'Professional', 'Strict Interviewer', 'Supportive'];
  public questionCounts = [5, 10, 15, 20];

  // Resumes list
  public resumes = [
    { name: 'Resume_Final.pdf', ats: 91, date: 'Just Now' },
    { name: 'Resume_v1.pdf', ats: 82, date: 'Yesterday' }
  ];

  // Mock checklist
  public systemChecks = [
    { name: 'Camera Status', status: 'Ready', desc: 'Video capture device detected' },
    { name: 'Microphone Status', status: 'Ready', desc: 'Vocal volume levels active' },
    { name: 'Internet Connection', status: 'Good', desc: 'Ping latency < 25ms' },
    { name: 'Browser Compatibility', status: 'Supported', desc: 'Chrome/Edge Engine verified' },
    { name: 'System Permissions', status: 'Granted', desc: 'Media device access confirmed' }
  ];

  // Side-HUD contents
  public quickTips = [
    { icon: '👁️', title: 'Maintain Eye Contact', desc: 'Look directly at your lens while speaking to feel engaged.' },
    { icon: '💪', title: 'Answer Confidently', desc: 'Enunciate clearly and steady your voice rhythm.' },
    { icon: '🤔', title: 'Think Before Speaking', desc: 'Take 2-3 seconds to outline your structural thoughts.' },
    { icon: '🚫', title: 'Avoid Filler Words', desc: 'Minimize "like" and "um" markers in answers.' },
    { icon: '🗣️', title: 'Speak Clearly', desc: 'Speak at a moderate pace to ensure the NLP engine parses correctly.' },
    { icon: '⏱️', title: 'Manage Time Well', desc: 'Keep your technical explanations under 3 minutes.' }
  ];

  public recentInterviews = [
    { company: 'Google', score: 82, role: 'Software Engineer', date: 'Yesterday' },
    { company: 'Amazon', score: 91, role: 'Full Stack Developer', date: '3 days ago' },
    { company: 'Microsoft', score: 87, role: 'Frontend Developer', date: 'Last week' },
  ];

  public recommendedPractices = [
    { title: 'Practice DSA', tag: 'High priority' },
    { title: 'Improve Communication', tag: 'High priority' },
    { title: 'Revise OOP Principles', tag: 'Medium priority' },
    { title: 'Strengthen DBMS queries', tag: 'Medium priority' },
    { title: 'Operating Systems basics', tag: 'Low priority' },
    { title: 'Computer Networking keys', tag: 'Low priority' }
  ];

  public getFilteredCompanies() {
    return this.companies.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(this.companySearch().toLowerCase());
      const matchFilter = this.companyFilter() === 'all' || c.category === this.companyFilter();
      return matchSearch && matchFilter;
    });
  }

  public getFilteredRoles() {
    return this.roles.filter((r) => {
      return r.name.toLowerCase().includes(this.roleSearch().toLowerCase());
    });
  }

  public nextStep(): void {
    if (this.currentWizardStep() === 1 && !this.selectedCompany()) {
      // Auto-assign first company if none selected
      this.selectedCompany.set(this.companies[0]);
    }
    if (this.currentWizardStep() === 2 && !this.selectedRole()) {
      // Auto-assign first role if none selected
      this.selectedRole.set(this.roles[0]);
    }
    if (this.currentWizardStep() < 5) {
      this.currentWizardStep.update((s) => s + 1);
    }
  }

  public prevStep(): void {
    if (this.currentWizardStep() > 1) {
      this.currentWizardStep.update((s) => s - 1);
    }
  }

  public selectCompany(comp: CompanyCard): void {
    this.selectedCompany.set(comp);
    // Bind to the shared service configuration
    this.interviewService.config().company = comp.name;
    this.nextStep();
  }

  public selectRole(role: RoleCard): void {
    this.selectedRole.set(role);
    // Bind to the shared service configuration
    this.interviewService.config().role = role.name;
    this.nextStep();
  }

  public selectResumeFile(name: string): void {
    this.selectedResume.set(name);
  }

  public triggerResumeUpload(): void {
    this.isUploadingResume.set(true);
    this.uploadProgress.set(0);

    const interval = setInterval(() => {
      this.uploadProgress.update((p) => p + 20);
      if (this.uploadProgress() >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          this.isUploadingResume.set(false);
          const newName = 'Resume_Uploaded_' + Date.now().toString().slice(-4) + '.pdf';
          this.resumes.unshift({ name: newName, ats: 88, date: 'Just now' });
          this.selectedResume.set(newName);
        }, 200);
      }
    }, 100);
  }

  public onStartInterview(): void {
    // Navigate setup wizard to instructions
    this.interviewService.setStep('INSTRUCTIONS');
  }
}
