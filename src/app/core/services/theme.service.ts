import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  readonly isDark = signal(false);

  toggle(): void { this.setDark(!this.isDark()); }

  setDark(dark: boolean): void {
    this.isDark.set(dark);
    this.document.documentElement.classList.toggle('theme-dark', dark);
  }
}
