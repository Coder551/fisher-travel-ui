import { Injectable } from '@angular/core';
import { DestinationRecommendation, TripSearch } from '../models/trip.models';

@Injectable({ providedIn: 'root' })
export class TripPlannerService {
  private readonly recommendations: DestinationRecommendation[] = [
    {
      id: 'asheville', rank: 1, city: 'Asheville', state: 'North Carolina', eyebrow: 'Mountain culture', score: 96,
      driveTime: '7 hr 42 min', distance: 498, fuelEstimate: 72, hotelEstimate: 189,
      imageUrl: 'linear-gradient(135deg, #48634e 0%, #9bb48f 48%, #e8d9bd 100%)', palette: 'sage',
      highlights: ['Blue Ridge Parkway', 'River Arts District', 'Farm-to-table dining'],
      routeStops: [
        { name: 'Shenandoah overlook', category: 'scenic', detail: '20 min detour', progress: 24 },
        { name: 'Roanoke lunch stop', category: 'food', detail: '4.8 ★', progress: 53 },
        { name: 'Blue Ridge rest area', category: 'rest', detail: 'Open 24 hours', progress: 76 },
      ],
    },
    {
      id: 'savannah', rank: 2, city: 'Savannah', state: 'Georgia', eyebrow: 'Coastal charm', score: 92,
      driveTime: '9 hr 18 min', distance: 612, fuelEstimate: 89, hotelEstimate: 214,
      imageUrl: 'linear-gradient(135deg, #7b9a91 0%, #d8c39c 55%, #f4eee1 100%)', palette: 'coast',
      highlights: ['Historic District', 'Forsyth Park', 'Tybee Island'],
      routeStops: [
        { name: 'Fayetteville market', category: 'food', detail: 'Local favorite', progress: 31 },
        { name: 'Congaree boardwalk', category: 'scenic', detail: '45 min detour', progress: 62 },
        { name: 'Santee travel plaza', category: 'rest', detail: 'Fuel & food', progress: 79 },
      ],
    },
    {
      id: 'charleston', rank: 3, city: 'Charleston', state: 'South Carolina', eyebrow: 'Food & history', score: 89,
      driveTime: '8 hr 51 min', distance: 574, fuelEstimate: 83, hotelEstimate: 228,
      imageUrl: 'linear-gradient(135deg, #bd8e68 0%, #d8c49b 50%, #879d77 100%)', palette: 'clay',
      highlights: ['King Street', 'Sullivan’s Island', 'Lowcountry cuisine'],
      routeStops: [
        { name: 'Richmond coffee stop', category: 'food', detail: '4.7 ★', progress: 22 },
        { name: 'Lake Gaston lookout', category: 'scenic', detail: '15 min detour', progress: 47 },
        { name: 'Florence service area', category: 'rest', detail: 'Open 24 hours', progress: 77 },
      ],
    },
  ];

  search(search: TripSearch): DestinationRecommendation[] {
    const limit = search.hours <= 6 ? 1 : search.hours <= 9 ? 2 : 3;
    return this.recommendations.slice(0, limit);
  }

  getDefaultSearch(): TripSearch {
    return { origin: 'Current location', destination: 'Surprise me', hours: 10, adults: 2, children: 1, ages: [8] };
  }
}
