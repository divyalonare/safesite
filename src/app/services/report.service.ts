import { Injectable, signal } from '@angular/core';

interface Report {
  id: string;
  title: string;
  category: string;
  severity: string;
  description: string;
  location: string;
  coordinates: { latitude: number; longitude: number; accuracy: number } | null;
  status: 'Pending' | 'In Progress' | 'Resolved';
  createdAt: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class ReportService {
  readonly reports = signal<Report[]>([]);
  readonly loadError = signal(false);
  readonly loading = signal(true);
  private ready = this.load();

  private open() {
    return new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open('safesite', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('reports', { keyPath: 'id' });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  private async load() {
    try {
      const db = await this.open();
      try {
        const rows = await new Promise<Report[]>((resolve, reject) => {
          const request = db.transaction('reports').objectStore('reports').getAll();
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        });
        this.reports.set(rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      } finally {
        db.close();
      }
    } catch {
      this.loadError.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  // Camera preview URLs expire. Store the actual image with the report.
  private async readPhoto(url: string) {
    if (!url) return '';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Photo unavailable');
    const blob = await response.blob();
    if (!blob.size) throw new Error('Empty photo');
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  async save(input: Omit<Report, 'id' | 'status' | 'createdAt'>) {
    await this.ready;
    const report: Report = {
      ...input,
      image: await this.readPhoto(input.image),
      id: crypto.randomUUID(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    const db = await this.open();
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction('reports', 'readwrite');
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error);
        tx.objectStore('reports').add(report);
      });
      this.reports.update((rows) => [report, ...rows]);
    } finally {
      db.close();
    }
  }
}
