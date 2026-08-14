import { TestBed } from '@angular/core/testing';
import { TripPlannerService } from '../../core/services/trip-planner.service';
import { RecommendationCardComponent } from './recommendation-card.component';

describe('RecommendationCardComponent', () => {
  it('renders and emits its destination', async () => {
    await TestBed.configureTestingModule({ imports: [RecommendationCardComponent] }).compileComponents();
    const fixture = TestBed.createComponent(RecommendationCardComponent);
    const recommendation = new TripPlannerService().search(new TripPlannerService().getDefaultSearch())[0];
    fixture.componentInstance.recommendation = recommendation;
    fixture.componentInstance.selected = true;
    const emitted: unknown[] = [];
    fixture.componentInstance.choose.subscribe((value) => emitted.push(value));
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('article') as HTMLElement).click();
    fixture.nativeElement.querySelector('article').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(emitted).toEqual([recommendation, recommendation]);
    expect(fixture.nativeElement.textContent).toContain('Asheville');
    expect(fixture.nativeElement.querySelector('article').classList.contains('selected')).toBe(true);
  });
});
