import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  readonly isAdmin = signal(true);
  setAdminAccess(enabled: boolean): void { this.isAdmin.set(enabled); }
}
