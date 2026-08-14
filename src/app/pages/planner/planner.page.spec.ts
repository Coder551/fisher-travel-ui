import { TestBed } from '@angular/core/testing';
import { PlannerPage } from './planner.page';
import { TripSearchComponent } from '../../features/trip-search/trip-search.component';
import { RecommendationCardComponent } from '../../features/recommendation-card/recommendation-card.component';
import { By } from '@angular/platform-browser';

describe('PlannerPage', () => {
  beforeEach(async () => TestBed.configureTestingModule({ imports: [PlannerPage] }).compileComponents());

  it('starts with a complete set of curated recommendations', () => {
    const fixture = TestBed.createComponent(PlannerPage);
    fixture.detectChanges();
    expect(fixture.componentInstance.results()).toHaveLength(3);
    expect(fixture.componentInstance.selected().city).toBe('Asheville');
    expect(fixture.nativeElement.textContent).toContain('Three trips worth taking');
  });

  it('replans and switches the selected route', () => {
    const fixture = TestBed.createComponent(PlannerPage);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const search = fixture.debugElement.query(By.directive(TripSearchComponent)).componentInstance as TripSearchComponent;
    search.plan.emit({ ...component.search(), hours: 7 });
    fixture.detectChanges();
    expect(component.hasSearched()).toBe(true);
    expect(component.results()).toHaveLength(2);
    const secondCard = fixture.debugElement.queryAll(By.directive(RecommendationCardComponent))[1].componentInstance as RecommendationCardComponent;
    secondCard.choose.emit(component.results()[1]);
    fixture.detectChanges();
    expect(component.selected().city).toBe('Savannah');
    expect(fixture.nativeElement.textContent).toContain('Increase your maximum drive time');
  });
});
