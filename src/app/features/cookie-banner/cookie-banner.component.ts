import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ConsentService } from '../../core/services/consent.service';

@Component({
  selector: 'app-cookie-banner',
  imports: [ButtonModule],
  templateUrl: './cookie-banner.component.html',
  styleUrl: './cookie-banner.component.css',
})
export class CookieBannerComponent {
  readonly consent = inject(ConsentService);
}
