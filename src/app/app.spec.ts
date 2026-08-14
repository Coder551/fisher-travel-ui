import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] }).compileComponents();
  });

  it('creates the application shell', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-site-header')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-site-footer')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-cookie-banner')).toBeTruthy();
  });
});
