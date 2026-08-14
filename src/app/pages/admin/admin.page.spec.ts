import { TestBed } from '@angular/core/testing';
import { AdminPage } from './admin.page';

describe('AdminPage', () => {
  it('renders protected metrics and provider health', async () => {
    await TestBed.configureTestingModule({ imports: [AdminPage] }).compileComponents();
    const fixture = TestBed.createComponent(AdminPage);
    fixture.detectChanges();
    expect(fixture.componentInstance.metrics).toHaveLength(4);
    expect(fixture.componentInstance.providers).toHaveLength(4);
    expect(fixture.nativeElement.textContent).toContain('Restricted workspace');
    expect(fixture.nativeElement.textContent).toContain('Hotel pricing');
  });
});
