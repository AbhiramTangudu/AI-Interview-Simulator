import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  public isDarkMode = signal<boolean>(true);

  constructor() {
    this.initTheme();
  }

  private initTheme(): void {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme');
      let isDark = true;

      if (storedTheme) {
        isDark = storedTheme === 'dark';
      } else {
        // Fallback to system preference on first visit
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }

      this.isDarkMode.set(isDark);
      
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }

  public toggleTheme(event: MouseEvent): void {
    if (typeof window === 'undefined') return;

    const documentRef = document as any;
    const isDark = this.isDarkMode();
    
    const toggleAction = () => {
      const newDark = !isDark;
      if (newDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      this.isDarkMode.set(newDark);
      localStorage.setItem('theme', newDark ? 'dark' : 'light');
    };

    if (!documentRef.startViewTransition) {
      toggleAction();
      return;
    }

    documentRef.startViewTransition(() => {
      toggleAction();
    });
  }
}
