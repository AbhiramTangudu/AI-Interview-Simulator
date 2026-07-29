import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-resume-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume-preview.html',
  styleUrl: './resume-preview.css',
})
export class ResumePreview {
  public resumeService = inject(ResumeService);

  public zoomLevel = signal<number>(100);
  public currentPage = signal<number>(1);
  public totalPages = signal<number>(3);
  public isFullscreen = signal<boolean>(false);

  zoomIn(): void {
    if (this.zoomLevel() < 150) {
      this.zoomLevel.update((z) => z + 10);
    }
  }

  zoomOut(): void {
    if (this.zoomLevel() > 60) {
      this.zoomLevel.update((z) => z - 10);
    }
  }

  fitWidth(): void {
    this.zoomLevel.set(100);
  }

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update((p) => p - 1);
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((p) => p + 1);
    }
  }

  toggleFullscreen(): void {
    this.isFullscreen.update((f) => !f);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.resumeService.uploadFile(input.files[0]).subscribe(() => {
        this.currentPage.set(1);
        this.zoomLevel.set(100);
      });
    }
  }

  removeFile(): void {
    this.resumeService.removeActiveResume();
  }
}
