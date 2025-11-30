import { Directive } from '@angular/core';

@Directive({
  selector: '[libSectionTitle]',
  standalone: true,
  host: {
    class: 'lib-section-title',
  },
})
export class SectionTitleDirective {}
