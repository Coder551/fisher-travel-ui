import { AdminAuthService } from './admin-auth.service';

describe('AdminAuthService', () => {
  it('tracks IT administrator access', () => {
    const service = new AdminAuthService();
    expect(service.isAdmin()).toBe(true);
    service.setAdminAccess(false);
    expect(service.isAdmin()).toBe(false);
    service.setAdminAccess(true);
    expect(service.isAdmin()).toBe(true);
  });
});
