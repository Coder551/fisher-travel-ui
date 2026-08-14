import { Component, computed, inject, Input, signal } from '@angular/core';
import { DestinationRecommendation } from '../../core/models/trip.models';
import { MapProviderService } from '../../core/services/map-provider.service';

@Component({
  selector: 'app-route-map',
  templateUrl: './route-map.component.html',
  styleUrl: './route-map.component.css',
})
export class RouteMapComponent {
  private readonly mapProvider = inject(MapProviderService);
  private readonly selectedState = signal<DestinationRecommendation | null>(null);
  @Input({ required: true }) set destination(value: DestinationRecommendation) { this.selectedState.set(value); }
  get destination(): DestinationRecommendation { return this.selectedState()!; }
  readonly pins = computed(() => this.selectedState() ? this.mapProvider.getPins(this.selectedState()!) : []);
  readonly providerName = this.mapProvider.providerName;
  readonly attributionUrl = this.mapProvider.attributionUrl;
}
