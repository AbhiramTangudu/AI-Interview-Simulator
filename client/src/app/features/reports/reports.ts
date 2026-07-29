import { Component, ElementRef, ViewChild, AfterViewInit, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export interface QuestionReviewItem {
  id: string;
  index: number;
  question: string;
  userResponse: string;
  aiFeedback: string;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  category: string;
  score: number;
}

export interface HistoryItem {
  company: string;
  role: string;
  date: string;
  duration: string;
  score: number;
  status: 'Excellent' | 'Good' | 'Needs Improvement';
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports implements OnInit, AfterViewInit, OnDestroy {
  private route = inject(ActivatedRoute);

  public activeTab = signal<'results' | 'history' | 'analytics'>('results');
  public expandedQuestionId = signal<string | null>(null);

  // Search & Filters for History
  public searchQuery = signal<string>('');
  public statusFilter = signal<string>('all');

  // ViewChild references for Chart.js
  @ViewChild('radarCanvas') radarCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('weeklyCanvas') weeklyCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('monthlyCanvas') monthlyCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('confidenceCanvas') confidenceCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('atsCanvas') atsCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('companyCanvas') companyCanvas?: ElementRef<HTMLCanvasElement>;

  private charts: Chart[] = [];

  // Mock Performance Radial indicators
  public radialMetrics = [
    { name: 'Technical Knowledge', score: 92, color: 'stroke-cyan-500 text-cyan-400' },
    { name: 'Communication Style', score: 88, color: 'stroke-indigo-500 text-indigo-400' },
    { name: 'Vocal Confidence', score: 87, color: 'stroke-emerald-500 text-emerald-400' },
    { name: 'Problem Solving', score: 90, color: 'stroke-purple-500 text-purple-400' },
    { name: 'Eye Contact', score: 92, color: 'stroke-pink-500 text-pink-400' },
    { name: 'Voice Clarity', score: 94, color: 'stroke-teal-500 text-teal-400' },
    { name: 'Speaking Speed', score: 85, color: 'stroke-amber-500 text-amber-400' },
    { name: 'Professionalism', score: 91, color: 'stroke-sky-500 text-sky-400' },
  ];

  // 5 Accordion Questions mock analysis
  public questionReviews: QuestionReviewItem[] = [
    {
      id: 'q_rev_1',
      index: 1,
      category: 'System Design',
      score: 90,
      question: 'Design a distributed rate limiter for a multi-region e-commerce API handling 100,000 requests per second. Explain how you prevent race conditions.',
      userResponse: 'I would use Redis with Lua scripting to implement the sliding window log algorithm. Race conditions are handled by taking advantage of Redis single-threaded execution context, which processes Lua scripts atomically. In multi-region settings, I would deploy local Redis instances near API gateways and aggregate counts asynchronously.',
      aiFeedback: 'Excellent choice of Redis and Lua scripts to guarantee thread-safe token updates. Local caching prevents round-trip delays.',
      strengths: ['Clear understanding of Redis atomicity limitations.', 'Proper use of sliding window log instead of static counters.'],
      weaknesses: ['Did not specify fallback mechanisms if localized Redis clusters fail.'],
      improvements: ['Discuss write concern vs local replication latency variables in regional Redis clusters.']
    },
    {
      id: 'q_rev_2',
      index: 2,
      category: 'Node.js Concurrency',
      score: 92,
      question: 'Explain how Node.js handles 50,000 concurrent WebSocket connections using single-threaded Event Loop architecture.',
      userResponse: 'Node.js uses Libuv thread pool to execute OS non-blocking I/O polls. Each WebSocket connection is tracked as an active file descriptor socket hook. The single-threaded Event Loop handles microtasks like process.nextTick and promise resolves first, followed by Macrotasks. Bounded file descriptor limits are set to allow multiple socket files.',
      aiFeedback: 'Excellent walkthrough of event loop phases. Described Promise scheduling queues correctly.',
      strengths: ['Identified OS file descriptor bounds accurately.', 'Differentiated microtasks from macro queue triggers.'],
      weaknesses: ['Missed discussing Worker Thread offloading for heavy CPU encryption calculations.'],
      improvements: ['Explain clustering clustering modules and Node.js thread offloading.']
    },
    {
      id: 'q_rev_3',
      index: 3,
      category: 'Databases',
      score: 85,
      question: 'Your MongoDB cluster is experiencing high query latency on a 500M document collection. How do you design Compound Indexes?',
      userResponse: 'I would design compound indexes following the Equality, Sort, and Range rule. For queries sorting results, compound index fields must cover sort keys first. If indexing fails, I would shard the database using a high-cardinality shard key, keeping secondary node replica read delays in check.',
      aiFeedback: 'Solid execution of compound index priorities and replica node checks.',
      strengths: ['Accurate explanation of Equality-Sort-Range index rules.', 'Addressed secondary read lags.'],
      weaknesses: ['Did not address index memory limits (RAM) for 500M documents.'],
      improvements: ['Recommend index prefix compression and memory monitoring indicators.']
    },
    {
      id: 'q_rev_4',
      index: 4,
      category: 'Coding DSA',
      score: 88,
      question: 'Walk through how you would implement a custom Least Recently Used (LRU) Cache data structure supporting get/put in O(1) time.',
      userResponse: 'I would combine a Hash Map with a Doubly Linked List. The Hash Map stores references to Doubly Linked List nodes, giving O(1) gets. Node modifications/updates move the node to the head of the list. eviction ejects nodes from the tail in O(1) steps.',
      aiFeedback: 'Perfect structural description. Doubly Linked List eviction works in strict O(1) time.',
      strengths: ['Excellent explanation of node updates.', 'HashMap lookup maps keys to node pointers successfully.'],
      weaknesses: ['Missing thread safety lock locks in multithreaded runtime environment models.'],
      improvements: ['Discuss cache capacity limits checks and process lock conditions.']
    },
    {
      id: 'q_rev_5',
      index: 5,
      category: 'Behavioral',
      score: 91,
      question: 'Describe a scenario where you strongly disagreed with a senior software architect on a microservices migration decision.',
      userResponse: 'In my last role, we debated migrating a monolith to microservices. The architect preferred immediate split. I recommended benchmarking network latency of API gateways first. We set up local docker tests showing a 300% delay increase, leading to a hybrid monolith approach.',
      aiFeedback: 'Great structured answer following the STAR framework. Clear situation, task, action, and results with benchmark metrics.',
      strengths: ['Use of data-driven benchmarking results to influence stakeholders.', 'Polite collaborative tone.'],
      weaknesses: ['Could specify long-term service split roadmap plans.'],
      improvements: ['Detail how the monolith code was decoupled in modules before database migration.']
    }
  ];

  // Placement Readiness
  public readiness = [
    { company: 'Google Target', score: 72, color: 'bg-cyan-500' },
    { company: 'Amazon Tech', score: 84, color: 'bg-amber-500' },
    { company: 'MicrosoftSTAR', score: 67, color: 'bg-indigo-500' },
    { company: 'Apple Core', score: 80, color: 'bg-teal-500' },
    { company: 'Meta AI', score: 85, color: 'bg-purple-500' },
    { company: 'TCS Digital', score: 90, color: 'bg-rose-500' }
  ];

  // AI recommendations
  public recommendations = [
    { icon: '💻', title: 'Improve DSA', desc: 'Cover multi-source BFS & Grid DP algorithms.' },
    { icon: '🗄️', title: 'Revise DBMS', desc: 'Focus on indexing write buffer performance.' },
    { icon: '🗣️', title: 'Improve Communication', desc: 'Practice mock STAR behavioral questions.' },
    { icon: '🚫', title: 'Reduce Filler Words', desc: 'Limit pause markers like "basically" and "um".' },
    { icon: '📄', title: 'Strengthen Resume', desc: 'Quantify impact metrics under GCP experience.' },
    { icon: '🎓', title: 'Practice HR Questions', desc: 'Outline compensation bounds and long term goals.' }
  ];

  // Mock History lists
  public historyList: HistoryItem[] = [
    { company: 'Google Mock', role: 'Frontend Developer', date: 'Today', duration: '30 mins', score: 89, status: 'Excellent' },
    { company: 'Google Mock', role: 'Software Engineer', date: 'Yesterday', duration: '45 mins', score: 82, status: 'Good' },
    { company: 'Amazon Mock', role: 'Full Stack Developer', date: '3 days ago', duration: '60 mins', score: 91, status: 'Excellent' },
    { company: 'Microsoft Mock', role: 'Frontend Developer', date: 'Last week', duration: '45 mins', score: 87, status: 'Good' },
    { company: 'Infosys Coding', role: 'Frontend Developer', date: '2 weeks ago', duration: '30 mins', score: 74, status: 'Needs Improvement' },
  ];

  // Achievements milestones
  public badges = [
    { emoji: '🎓', title: 'First Interview', desc: 'Completed inaugural mock run', unlocked: true },
    { emoji: '🔥', title: '7-Day Streak', desc: 'Practiced daily for 7 days', unlocked: true },
    { emoji: '💬', title: '50 Qs Answered', desc: '50 questions calibrated', unlocked: false },
    { emoji: '📄', title: 'Resume Expert', desc: 'ATS ranking score > 85%', unlocked: true },
    { emoji: '🎙️', title: 'Speech Pro', desc: 'Filler word index < 2%', unlocked: true },
    { emoji: '🏆', title: 'Interview Master', desc: 'Score > 90% in 5 rounds', unlocked: false }
  ];

  ngOnInit(): void {
    // Read active path from ActivatedRoute
    this.route.url.subscribe((urlSegments) => {
      const path = urlSegments[0]?.path;
      if (path === 'history') {
        this.activeTab.set('history');
      } else {
        this.activeTab.set('results');
      }
    });
  }

  ngAfterViewInit(): void {
    // Initialize radar chart once layout mounts
    this.initRadarChart();
    this.initAnalyticsCharts();
  }

  public setTab(tab: 'results' | 'history' | 'analytics'): void {
    this.activeTab.set(tab);
    // Allow DOM to cycle, then rebuild charts
    setTimeout(() => {
      this.initRadarChart();
      this.initAnalyticsCharts();
    }, 50);
  }

  public toggleQuestion(id: string): void {
    if (this.expandedQuestionId() === id) {
      this.expandedQuestionId.set(null);
    } else {
      this.expandedQuestionId.set(id);
    }
  }

  public getFilteredHistory() {
    return this.historyList.filter((item) => {
      const matchSearch =
        item.company.toLowerCase().includes(this.searchQuery().toLowerCase()) ||
        item.role.toLowerCase().includes(this.searchQuery().toLowerCase());
      const matchStatus = this.statusFilter() === 'all' || item.status === this.statusFilter();
      return matchSearch && matchStatus;
    });
  }

  private destroyCharts(): void {
    this.charts.forEach((chart) => chart.destroy());
    this.charts = [];
  }

  private initRadarChart(): void {
    if (!this.radarCanvas) return;
    const ctx = this.radarCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    // Clear existing instances to avoid duplicates
    this.destroyCharts();

    const radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Technical', 'Communication', 'Leadership', 'Confidence', 'Critical Thinking', 'Presentation'],
        datasets: [{
          label: 'Percentile Score',
          data: [92, 88, 80, 87, 90, 84],
          backgroundColor: 'rgba(6, 182, 212, 0.25)',
          borderColor: '#06b6d4',
          borderWidth: 2,
          pointBackgroundColor: '#06b6d4',
          pointBorderColor: '#fff',
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            angleLines: { color: 'rgba(51, 65, 85, 0.2)' },
            grid: { color: 'rgba(51, 65, 85, 0.2)' },
            pointLabels: { color: '#94a3b8', font: { size: 10 } },
            ticks: { display: false },
            suggestedMin: 50,
            suggestedMax: 100
          }
        }
      }
    });

    this.charts.push(radarChart);
  }

  private initAnalyticsCharts(): void {
    if (this.activeTab() !== 'analytics') return;

    // 1. Weekly Practice Chart (Line)
    if (this.weeklyCanvas) {
      const ctx = this.weeklyCanvas.nativeElement.getContext('2d');
      if (ctx) {
        const c = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
              label: 'Practice Hours',
              data: [12, 15, 18.2, 16],
              borderColor: '#06b6d4',
              backgroundColor: 'rgba(6, 182, 212, 0.1)',
              fill: true,
              borderWidth: 3,
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } } },
              y: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } } }
            }
          }
        });
        this.charts.push(c);
      }
    }

    // 2. Monthly Score Progress (Bar)
    if (this.monthlyCanvas) {
      const ctx = this.monthlyCanvas.nativeElement.getContext('2d');
      if (ctx) {
        const c = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['May', 'Jun', 'Jul'],
            datasets: [{
              label: 'Average Score',
              data: [76, 82, 89],
              backgroundColor: ['rgba(99, 102, 241, 0.8)', 'rgba(168, 85, 247, 0.8)', 'rgba(6, 182, 212, 0.8)'],
              borderRadius: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 9 } } },
              y: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } }, min: 50, max: 100 }
            }
          }
        });
        this.charts.push(c);
      }
    }

    // 3. Confidence Trend (Line)
    if (this.confidenceCanvas) {
      const ctx = this.confidenceCanvas.nativeElement.getContext('2d');
      if (ctx) {
        const c = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['S1', 'S2', 'S3', 'S4', 'S5'],
            datasets: [{
              label: 'Vocal Confidence %',
              data: [78, 80, 84, 85, 87],
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              fill: true,
              borderWidth: 3,
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } } },
              y: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } }, min: 50 }
            }
          }
        });
        this.charts.push(c);
      }
    }

    // 4. ATS Trend (Line)
    if (this.atsCanvas) {
      const ctx = this.atsCanvas.nativeElement.getContext('2d');
      if (ctx) {
        const c = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['V1', 'V2', 'Final'],
            datasets: [{
              label: 'ATS Match Score',
              data: [82, 89, 91],
              borderColor: '#a855f7',
              backgroundColor: 'rgba(168, 85, 247, 0.1)',
              fill: true,
              borderWidth: 3,
              tension: 0.35
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } } },
              y: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } }, min: 70 }
            }
          }
        });
        this.charts.push(c);
      }
    }

    // 5. Company wise Performance (Bar)
    if (this.companyCanvas) {
      const ctx = this.companyCanvas.nativeElement.getContext('2d');
      if (ctx) {
        const c = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['Google', 'Amazon', 'Microsoft'],
            datasets: [{
              label: 'Avg Score',
              data: [85, 91, 87],
              backgroundColor: ['rgba(6, 182, 212, 0.85)', 'rgba(245, 158, 11, 0.85)', 'rgba(99, 102, 241, 0.85)'],
              borderRadius: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 9 } } },
              y: { grid: { color: 'rgba(51, 65, 85, 0.15)' }, ticks: { color: '#94a3b8', font: { size: 9 } }, min: 60 }
            }
          }
        });
        this.charts.push(c);
      }
    }
  }

  ngOnDestroy(): void {
    this.destroyCharts();
  }
}
