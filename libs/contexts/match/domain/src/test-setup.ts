import '@analogjs/vitest-angular/setup-snapshots';

// Global setup
Object.defineProperty(window, 'DragEvent', {
  value: class DragEvent {},
});
