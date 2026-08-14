import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { DestinationRecommendation, TripSearch } from '../../core/models/trip.models';
import { TripPlannerService } from '../../core/services/trip-planner.service';
import { RecommendationCardComponent } from '../../features/recommendation-card/recommendation-card.component';
import { RouteMapComponent } from '../../features/route-map/route-map.component';
import { TripSearchComponent } from '../../features/trip-search/trip-search.component';

@Component({
  selector: 'app-planner-page',
  imports: [CurrencyPipe, TripSearchComponent, RouteMapComponent, RecommendationCardComponent],
  templateUrl: './planner.page.html',
  styleUrl: './planner.page.css',
})
export class PlannerPage {
  private readonly planner = inject(TripPlannerService);
  readonly search = signal<TripSearch>(this.planner.getDefaultSearch());
  readonly results = signal(this.planner.search(this.search()));
  readonly selected = signal<DestinationRecommendation>(this.results()[0]);
  readonly hasSearched = signal(false);

  planTrip(search: TripSearch): void {
    this.search.set(search);
    const results = this.planner.search(search);
    this.results.set(results);
    this.selected.set(results[0]);
    this.hasSearched.set(true);
  }

  choose(recommendation: DestinationRecommendation): void { this.selected.set(recommendation); }
}
