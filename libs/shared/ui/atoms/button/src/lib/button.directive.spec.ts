import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonDirective } from './button.directive';

@Component({
  standalone: true,
  imports: [ButtonDirective],
  template: `<button appButton variant="primary" size="square">
    Test Button
  </button>`,
})
class TestComponent {}

describe('ButtonDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let buttonElement: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    buttonElement = fixture.nativeElement.querySelector('button');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply base class', () => {
    expect(buttonElement.classList.contains('btn-base')).toBe(true);
  });

  it('should apply variant class', () => {
    expect(buttonElement.classList.contains('btn-primary')).toBe(true);
  });

  it('should apply size class', () => {
    expect(buttonElement.classList.contains('btn-square')).toBe(true);
  });

  it('should set type attribute', () => {
    expect(buttonElement.getAttribute('type')).toBe('button');
  });

  it('should set aria attributes', () => {
    expect(buttonElement.getAttribute('aria-busy')).toBe('false');
    expect(buttonElement.getAttribute('aria-disabled')).toBe('false');
  });
});
