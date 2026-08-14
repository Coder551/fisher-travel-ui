import { TestBed } from '@angular/core/testing';
import { PrivacyPage } from './privacy.page';

describe('PrivacyPage', () => {
  beforeEach(() => localStorage.clear());
  it('renders the policy and resets preferences', async () => {
    await TestBed.configureTestingModule({ imports: [PrivacyPage] }).compileComponents();
    const fixture = TestBed.createComponent(PrivacyPage);
    fixture.componentInstance.consent.acceptAll();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('We do not sell');
    (fixture.nativeElement.querySelector('aside button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.consent.choice()).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Not selected');
  });
});
