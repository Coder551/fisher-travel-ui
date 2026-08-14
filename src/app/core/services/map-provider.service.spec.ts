import { MapProviderService } from './map-provider.service';
import { TripPlannerService } from './trip-planner.service';

describe('MapProviderService', () => {
  it('projects route stops and endpoints into map pins', () => {
    const service = new MapProviderService();
    const destination = new TripPlannerService().search(new TripPlannerService().getDefaultSearch())[0];
    destination.routeStops.push({ name: 'Bonus stop', category: 'rest', detail: 'Any time', progress: 90 });
    const pins = service.getPins(destination);
    expect(service.providerName).toBe('OpenStreetMap');
    expect(service.attributionUrl).toContain('openstreetmap');
    expect(pins).toHaveLength(6);
    expect(pins[0].type).toBe('origin');
    expect(pins.at(-1)?.label).toBe('Asheville');
    expect(pins.at(-2)?.y).toBe(45);
  });
});
