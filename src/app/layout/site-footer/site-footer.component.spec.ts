import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteFooterComponent } from './site-footer.component';

describe('SiteFooterComponent', () => {
  it('renders the current year and privacy link', async () => {
    await TestBed.configureTestingModule({ imports: [SiteFooterComponent], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(SiteFooterComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.year).toBe(new Date().getFullYear());
    expect(fixture.nativeElement.textContent).toContain('Privacy policy');
  });
});
