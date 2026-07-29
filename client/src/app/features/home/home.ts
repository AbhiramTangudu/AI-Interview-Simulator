import { Component, OnInit, ElementRef, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../shared/layout/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Features } from './components/features/features';
import { Stats } from './components/stats/stats';
import { Companies } from './components/companies/companies';
import { Workflow } from './components/workflow/workflow';
import { Footer } from '../../shared/layout/footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Hero,
    Features,
    Stats,
    Companies,
    Workflow,
    Footer,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  private elementRef = inject(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            this.observer?.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
      });

      // Target all elements with class 'reveal-on-scroll'
      setTimeout(() => {
        const revealElements = this.elementRef.nativeElement.querySelectorAll('.reveal-on-scroll');
        revealElements.forEach((el: Element) => {
          this.observer?.observe(el);
        });
      }, 150);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
