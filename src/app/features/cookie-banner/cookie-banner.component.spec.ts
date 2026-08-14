import { TestBed } from '@angular/core/testing';
import { ConsentService } from '../../core/services/consent.service';
import { CookieBannerComponent } from './cookie-banner.component';

describe('CookieBannerComponent', () => {
  beforeEach(() => localStorage.clear());

  it('offers both choices and closes after accepting', async () => {
    await TestBed.configureTestingModule({ imports: [CookieBannerComponent] }).compileComponents();
    const fixture = TestBed.createComponent(CookieBannerComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Your journey, your privacy');
    (fixture.nativeElement.querySelector('button:last-child') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('aside')).toBeNull();
    expect(TestBed.inject(ConsentService).choice()).toBe('accepted');
  });

  it('supports essential-only consent from the banner', async () => {
    await TestBed.configureTestingModule({ imports: [CookieBannerComponent] }).compileComponents();
    const fixture = TestBed.createComponent(CookieBannerComponent);
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('button.essential') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.consent.choice()).toBe('essential');
  });
});
