import { Injectable, signal } from '@angular/core';

export type ConsentChoice = 'accepted' | 'essential' | null;

@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly storageKey = 'travel-fisher-cookie-consent';
  readonly choice = signal<ConsentChoice>(this.readChoice());

  acceptAll(): void { this.save('accepted'); }
  essentialOnly(): void { this.save('essential'); }
  clear(): void { localStorage.removeItem(this.storageKey); this.choice.set(null); }

  private save(choice: Exclude<ConsentChoice, null>): void {
    localStorage.setItem(this.storageKey, choice);
    this.choice.set(choice);
  }

  private readChoice(): ConsentChoice {
    const value = localStorage.getItem(this.storageKey);
    return value === 'accepted' || value === 'essential' ? value : null;
  }
}
