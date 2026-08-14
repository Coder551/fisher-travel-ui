import { Component, inject } from '@angular/core';
import { AdminMetricsService } from '../../core/services/admin-metrics.service';

@Component({
  selector: 'app-admin-page',
  templateUrl: './admin.page.html',
  styleUrl: './admin.page.css',
})
export class AdminPage {
  private readonly adminMetrics = inject(AdminMetricsService);
  readonly metrics = this.adminMetrics.getMetrics();
  readonly providers = this.adminMetrics.getProviders();
}
