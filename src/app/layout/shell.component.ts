import { Component, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { MediaMatcher } from '@angular/cdk/layout';

@Component({
  selector: 'app-shell',
  templateUrl: './shell.component.html',
  styleUrls: ['./shell.component.css'],
  standalone: false,
})
export class ShellComponent {
  mobileQuery: MediaQueryList;
  isSidenavOpen = true;

  isDarkTheme = true;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private media: MediaMatcher
  ) {
    this.mobileQuery = this.media.matchMedia('(max-width: 768px)');
    this.isSidenavOpen = !this.mobileQuery.matches;
    
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light') this.isDarkTheme = false;
      if (saved === 'dark') this.isDarkTheme = true;
    } catch {}
    this.applyTheme(this.isDarkTheme);
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    this.applyTheme(this.isDarkTheme);
    try {
      localStorage.setItem('theme', this.isDarkTheme ? 'dark' : 'light');
    } catch {}
  }

  private applyTheme(isDark: boolean) {
    const body = this.document.body;
    body.classList.remove('theme-dark', 'theme-light');
    body.classList.add(isDark ? 'theme-dark' : 'theme-light');
  }
}
