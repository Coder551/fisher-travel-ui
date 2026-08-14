import { TestBed } from '@angular/core/testing';
import { TripPlannerService } from './trip-planner.service';

describe('TripPlannerService', () => {
  let service: TripPlannerService;
  beforeEach(() => { service = TestBed.inject(TripPlannerService); });

  it('returns a safe default search', () => {
    expect(service.getDefaultSearch()).toEqual({ origin: 'Current location', destination: 'Surprise me', hours: 10, adults: 2, children: 1, ages: [8] });
  });

  it('limits recommendations by travel time', () => {
    const search = service.getDefaultSearch();
    expect(service.search({ ...search, hours: 6 })).toHaveLength(1);
    expect(service.search({ ...search, hours: 9 })).toHaveLength(2);
    expect(service.search({ ...search, hours: 36 })).toHaveLength(3);
  });
});
