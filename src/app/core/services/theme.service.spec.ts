import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  beforeEach(() => { document.documentElement.classList.remove('theme-dark'); service = TestBed.inject(ThemeService); });
  afterEach(() => document.documentElement.classList.remove('theme-dark'));

  it('sets and toggles dark mode on the document', () => {
    service.setDark(true);
    expect(service.isDark()).toBe(true);
    expect(document.documentElement.classList.contains('theme-dark')).toBe(true);
    service.toggle();
    expect(service.isDark()).toBe(false);
    expect(document.documentElement.classList.contains('theme-dark')).toBe(false);
  });
});
