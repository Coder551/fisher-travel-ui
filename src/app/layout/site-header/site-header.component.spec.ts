import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AdminAuthService } from '../../core/services/admin-auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { SiteHeaderComponent } from './site-header.component';

describe('SiteHeaderComponent', () => {
  beforeEach(async () => TestBed.configureTestingModule({ imports: [SiteHeaderComponent], providers: [provideRouter([])] }).compileComponents());

  it('renders admin navigation and toggles theme', () => {
    const fixture = TestBed.createComponent(SiteHeaderComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('IT admin');
    (fixture.nativeElement.querySelector('.theme-button') as HTMLButtonElement).click();
    expect(TestBed.inject(ThemeService).isDark()).toBe(true);
    TestBed.inject(AdminAuthService).setAdminAccess(false);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('IT admin');
  });
});
