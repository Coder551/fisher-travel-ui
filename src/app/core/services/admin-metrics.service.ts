import { Injectable } from '@angular/core';

export interface AdminMetric { label: string; value: string; delta: string; icon: string; }
export interface ProviderStatus { name: string; type: string; status: 'Operational' | 'Degraded'; latency: string; }

@Injectable({ providedIn: 'root' })
export class AdminMetricsService {
  getMetrics(): AdminMetric[] {
    return [
      { label: 'Trips planned', value: '12,486', delta: '+18.4%', icon: 'pi pi-map' },
      { label: 'Active travelers', value: '3,842', delta: '+9.2%', icon: 'pi pi-users' },
      { label: 'API requests', value: '284k', delta: '+21.7%', icon: 'pi pi-bolt' },
      { label: 'Avg. response', value: '186ms', delta: '−12.1%', icon: 'pi pi-gauge' },
    ];
  }

  getProviders(): ProviderStatus[] {
    return [
      { name: 'OpenStreetMap', type: 'Map tiles & geocoding', status: 'Operational', latency: '112 ms' },
      { name: 'Route intelligence', type: 'Directions & waypoints', status: 'Operational', latency: '184 ms' },
      { name: 'Fuel price data', type: 'Regional cost estimates', status: 'Operational', latency: '246 ms' },
      { name: 'Hotel pricing', type: 'Nightly rate estimates', status: 'Degraded', latency: '618 ms' },
    ];
  }
}
