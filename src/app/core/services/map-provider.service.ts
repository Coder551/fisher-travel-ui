import { Injectable } from '@angular/core';
import { DestinationRecommendation } from '../models/trip.models';

export interface MapPin { label: string; x: number; y: number; type: 'origin' | 'destination' | 'stop'; }

@Injectable({ providedIn: 'root' })
export class MapProviderService {
  readonly providerName = 'OpenStreetMap';
  readonly attributionUrl = 'https://www.openstreetmap.org/copyright';

  getPins(destination: DestinationRecommendation): MapPin[] {
    const stops = destination.routeStops.map((stop, index) => ({
      label: stop.name, x: 24 + stop.progress * .55, y: [33, 57, 38][index] ?? 45, type: 'stop' as const,
    }));
    return [
      { label: 'Your location', x: 13, y: 71, type: 'origin' },
      ...stops,
      { label: destination.city, x: 83, y: 22, type: 'destination' },
    ];
  }
}
