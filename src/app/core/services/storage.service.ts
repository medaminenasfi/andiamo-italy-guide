import { DOCUMENT, inject, Injectable } from '@angular/core';

const PREFIX = 'studia:';

/** Typed localStorage access. Falls back to memory when storage is missing, blocked or full. */
@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly memory = new Map<string, string>();

  read<T>(key: string, isValid: (value: unknown) => value is T, fallback: T): T {
    const raw = this.memory.get(key) ?? this.readRaw(key);
    if (raw === null) {
      return fallback;
    }
    try {
      const value: unknown = JSON.parse(raw);
      return isValid(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  write(key: string, value: unknown): void {
    const raw = JSON.stringify(value);
    try {
      this.storage().setItem(PREFIX + key, raw);
      this.memory.delete(key);
    } catch {
      this.memory.set(key, raw);
    }
  }

  remove(key: string): void {
    this.memory.delete(key);
    try {
      this.storage().removeItem(PREFIX + key);
    } catch {
      // Storage unavailable: the in-memory copy is already gone.
    }
  }

  private readRaw(key: string): string | null {
    try {
      return this.storage().getItem(PREFIX + key);
    } catch {
      return null;
    }
  }

  private storage(): Storage {
    const storage = this.window?.localStorage;
    if (!storage) {
      throw new Error('localStorage is unavailable');
    }
    return storage;
  }
}
