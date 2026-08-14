import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { SliderModule } from 'primeng/slider';
import { TripSearch } from '../../core/models/trip.models';

@Component({
  selector: 'app-trip-search',
  imports: [FormsModule, ButtonModule, InputNumberModule, SelectModule, SliderModule],
  templateUrl: './trip-search.component.html',
  styleUrl: './trip-search.component.css',
})
export class TripSearchComponent {
  @Input({ required: true }) search!: TripSearch;
  @Output() plan = new EventEmitter<TripSearch>();
  readonly hourOptions = Array.from({ length: 36 }, (_, index) => ({ label: `${index + 1} ${index ? 'hours' : 'hour'}`, value: index + 1 }));

  submit(): void { this.plan.emit({ ...this.search, ages: [...this.search.ages] }); }
  useCurrentLocation(): void { this.search.origin = 'Current location'; }
  updateChildren(count: number | null): void {
    this.search.children = count ?? 0;
    this.search.ages = Array.from({ length: this.search.children }, (_, i) => this.search.ages[i] ?? 8);
  }
}
