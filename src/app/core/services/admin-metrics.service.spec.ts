import { AdminMetricsService } from './admin-metrics.service';

describe('AdminMetricsService', () => {
  const service = new AdminMetricsService();
  it('supplies the dashboard metrics', () => { expect(service.getMetrics()).toHaveLength(4); expect(service.getMetrics()[0].label).toBe('Trips planned'); });
  it('supplies provider health data', () => { expect(service.getProviders()).toHaveLength(4); expect(service.getProviders().at(-1)?.status).toBe('Degraded'); });
});
