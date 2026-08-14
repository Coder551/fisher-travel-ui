import { TestBed } from '@angular/core/testing';
import { TripPlannerService } from '../../core/services/trip-planner.service';
import { RouteMapComponent } from './route-map.component';

describe('RouteMapComponent', () => {
  it('renders provider-backed pins for the selected destination', async () => {
    await TestBed.configureTestingModule({ imports: [RouteMapComponent] }).compileComponents();
    const fixture = TestBed.createComponent(RouteMapComponent);
    expect(fixture.componentInstance.pins()).toEqual([]);
    const destination = new TripPlannerService().search(new TripPlannerService().getDefaultSearch())[0];
    fixture.componentInstance.destination = destination;
    fixture.detectChanges();
    expect(fixture.componentInstance.destination).toBe(destination);
    expect(fixture.componentInstance.pins()).toHaveLength(5);
    expect(fixture.nativeElement.querySelectorAll('.pin')).toHaveLength(5);
    expect(fixture.nativeElement.textContent).toContain('OpenStreetMap');
  });
});
