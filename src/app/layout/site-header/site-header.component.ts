import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AdminAuthService } from '../../core/services/admin-auth.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-site-header',
  imports: [ButtonModule, RouterLink, RouterLinkActive],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
})
export class SiteHeaderComponent {
  readonly theme = inject(ThemeService);
  readonly auth = inject(AdminAuthService);
}
