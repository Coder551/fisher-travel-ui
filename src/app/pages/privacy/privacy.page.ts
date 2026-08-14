import { Component, inject } from '@angular/core';
import { ConsentService } from '../../core/services/consent.service';

@Component({
  selector: 'app-privacy-page',
  templateUrl: './privacy.page.html',
  styleUrl: './privacy.page.css',
})
export class PrivacyPage {
  readonly consent = inject(ConsentService);
  resetPreferences(): void { this.consent.clear(); }
}
