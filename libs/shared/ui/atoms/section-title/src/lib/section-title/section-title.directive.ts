import { Directive } from '@angular/core';

@Directive({
  selector: '[libSectionTitle]',
  standalone: true,
  host: {
    class:
      'block text-sm font-bold uppercase tracking-wider text-text-tertiary px-4 mb-3',
  },
})
export class SectionTitleDirective {}
