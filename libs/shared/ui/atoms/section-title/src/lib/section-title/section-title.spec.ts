import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SectionTitleDirective } from './section-title.directive';

@Component({
  standalone: true,
  imports: [SectionTitleDirective],
  template: '<h2 libSectionTitle>Test Title</h2>',
})
class TestComponent {}

describe('SectionTitleDirective', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionTitleDirective, TestComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h2')).toBeTruthy();
  });
});
