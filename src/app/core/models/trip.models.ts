export interface TripSearch {
  origin: string;
  destination: string;
  hours: number;
  adults: number;
  children: number;
  ages: number[];
}

export interface RouteStop {
  name: string;
  category: 'scenic' | 'food' | 'rest';
  detail: string;
  progress: number;
}

export interface DestinationRecommendation {
  id: string;
  rank: number;
  city: string;
  state: string;
  eyebrow: string;
  score: number;
  driveTime: string;
  distance: number;
  fuelEstimate: number;
  hotelEstimate: number;
  imageUrl: string;
  palette: string;
  highlights: string[];
  routeStops: RouteStop[];
}
