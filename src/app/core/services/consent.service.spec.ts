import { ConsentService } from './consent.service';

describe('ConsentService', () => {
  beforeEach(() => localStorage.clear());

  it('starts empty for missing or invalid stored values', () => {
    expect(new ConsentService().choice()).toBeNull();
    localStorage.setItem('travel-fisher-cookie-consent', 'maybe');
    expect(new ConsentService().choice()).toBeNull();
  });

  it('loads and updates every supported choice', () => {
    localStorage.setItem('travel-fisher-cookie-consent', 'accepted');
    expect(new ConsentService().choice()).toBe('accepted');
    localStorage.setItem('travel-fisher-cookie-consent', 'essential');
    const service = new ConsentService();
    expect(service.choice()).toBe('essential');
    service.acceptAll();
    expect(service.choice()).toBe('accepted');
    service.essentialOnly();
    expect(service.choice()).toBe('essential');
    service.clear();
    expect(service.choice()).toBeNull();
    expect(localStorage.getItem('travel-fisher-cookie-consent')).toBeNull();
  });
});
