import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-performance-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './performance-chart.html',
  styleUrl: './performance-chart.css',
})
export class PerformanceChart implements AfterViewInit, OnDestroy {
  @ViewChild('practiceCanvas') practiceCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('scoreCanvas') scoreCanvas!: ElementRef<HTMLCanvasElement>;

  public activeLeftTab = signal<'practice' | 'ats'>('practice');
  public activeRightTab = signal<'interview' | 'confidence'>('interview');

  private practiceChart?: Chart;
  private scoreChart?: Chart;

  ngAfterViewInit(): void {
    this.initLeftChart();
    this.initRightChart();
  }

  public setLeftTab(tab: 'practice' | 'ats'): void {
    this.activeLeftTab.set(tab);
    this.updateLeftChart();
  }

  public setRightTab(tab: 'interview' | 'confidence'): void {
    this.activeRightTab.set(tab);
    this.updateRightChart();
  }

  private initLeftChart(): void {
    if (!this.practiceCanvas) return;
    const ctx = this.practiceCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.practiceChart = new Chart(ctx, {
      type: 'line',
      data: this.getLeftChartData(ctx),
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0f172a',
            borderColor: '#334155',
            borderWidth: 1,
            titleColor: '#f8fafc',
            bodyColor: '#06b6d4',
            padding: 10,
            displayColors: false,
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(51, 65, 85, 0.2)' },
            ticks: { color: '#94a3b8', font: { size: 10 } },
          },
          y: {
            grid: { color: 'rgba(51, 65, 85, 0.2)' },
            ticks: { color: '#94a3b8', font: { size: 11 } },
            beginAtZero: true,
          },
        },
      },
    });
  }

  private updateLeftChart(): void {
    if (!this.practiceChart) return;
    const ctx = this.practiceCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.practiceChart.data = this.getLeftChartData(ctx);
    this.practiceChart.update('active');
  }

  private getLeftChartData(ctx: CanvasRenderingContext2D) {
    const isPractice = this.activeLeftTab() === 'practice';
    const gradient = ctx.createLinearGradient(0, 0, 0, 250);

    if (isPractice) {
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
      gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');
      return {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Practice Hours',
          data: [1.5, 2.0, 1.2, 3.5, 2.8, 4.0, 3.2],
          borderColor: '#06b6d4',
          borderWidth: 3,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#38bdf8',
          pointBorderColor: '#0f172a',
          pointBorderWidth: 2,
          pointRadius: 4,
        }]
      };
    } else {
      gradient.addColorStop(0, 'rgba(168, 85, 247, 0.3)');
      gradient.addColorStop(1, 'rgba(168, 85, 247, 0.0)');
      return {
        labels: ['Upload 1', 'Upload 2', 'Upload 3', 'Upload 4', 'Upload 5'],
        datasets: [{
          label: 'ATS Score',
          data: [72, 75, 81, 85, 89],
          borderColor: '#a855f7',
          borderWidth: 3,
          backgroundColor: gradient,
          fill: true,
          tension: 0.35,
          pointBackgroundColor: '#c084fc',
          pointBorderColor: '#0f172a',
          pointBorderWidth: 2,
          pointRadius: 4,
        }]
      };
    }
  }

  private initRightChart(): void {
    if (!this.scoreCanvas) return;
    const ctx = this.scoreCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.scoreChart = new Chart(ctx, {
      type: this.activeRightTab() === 'interview' ? 'bar' : 'line',
      data: this.getRightChartData(ctx),
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0f172a',
            borderColor: '#334155',
            borderWidth: 1,
            titleColor: '#f8fafc',
            bodyColor: '#10b981',
            padding: 10,
            displayColors: false,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#94a3b8', font: { size: 10 } },
          },
          y: {
            grid: { color: 'rgba(51, 65, 85, 0.2)' },
            ticks: { color: '#94a3b8', font: { size: 11 } },
            min: 50,
            max: 100,
          },
        },
      },
    });
  }

  private updateRightChart(): void {
    if (!this.scoreCanvas) return;
    const ctx = this.scoreCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    if (this.scoreChart) {
      this.scoreChart.destroy();
    }

    this.initRightChart();
  }

  private getRightChartData(ctx: CanvasRenderingContext2D) {
    const isInterview = this.activeRightTab() === 'interview';

    if (isInterview) {
      return {
        labels: ['Google Tech', 'Amazon System', 'Microsoft STAR', 'Infosys Coding'],
        datasets: [{
          label: 'Interview Score',
          data: [94, 88, 91, 83],
          backgroundColor: [
            'rgba(6, 182, 212, 0.75)',
            'rgba(99, 102, 241, 0.75)',
            'rgba(168, 85, 247, 0.75)',
            'rgba(56, 189, 248, 0.75)',
          ],
          borderColor: ['#06b6d4', '#6366f1', '#a855f7', '#38bdf8'],
          borderWidth: 1.5,
          borderRadius: 8,
        }]
      };
    } else {
      const gradient = ctx.createLinearGradient(0, 0, 0, 250);
      gradient.addColorStop(0, 'rgba(16, 185, 129, 0.3)');
      gradient.addColorStop(1, 'rgba(16, 185, 129, 0.0)');
      return {
        labels: ['Session 1', 'Session 2', 'Session 3', 'Session 4', 'Session 5'],
        datasets: [{
          label: 'Vocal Confidence %',
          data: [78, 80, 84, 85, 87],
          borderColor: '#10b981',
          borderWidth: 3,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#34d399',
          pointBorderColor: '#0f172a',
          pointBorderWidth: 2,
          pointRadius: 4,
        }]
      };
    }
  }

  ngOnDestroy(): void {
    this.practiceChart?.destroy();
    this.scoreChart?.destroy();
  }
}
