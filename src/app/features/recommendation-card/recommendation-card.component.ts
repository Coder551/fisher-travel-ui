import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DestinationRecommendation } from '../../core/models/trip.models';

@Component({
  selector: 'app-recommendation-card',
  imports: [CurrencyPipe],
  templateUrl: './recommendation-card.component.html',
  styleUrl: './recommendation-card.component.css',
})
export class RecommendationCardComponent {
  @Input({ required: true }) recommendation!: DestinationRecommendation;
  @Input() selected = false;
  @Output() choose = new EventEmitter<DestinationRecommendation>();
}
