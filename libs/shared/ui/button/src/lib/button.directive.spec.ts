import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ButtonDirective } from './button.directive';

@Component({
  standalone: true,
  imports: [ButtonDirective],
  template: `
    <button
      appButton
      [variant]="variant"
      [size]="size"
      [loading]="loading"
      [disabled]="disabled"
      [fullWidth]="fullWidth"
    >
      Click me
    </button>
  `,
})
class TestHostComponent {
  variant: any = 'primary';
  size: any = 'md';
  loading = false;
  disabled = false;
  fullWidth = false;
}

describe('ButtonDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('button');
  });

  it('should create', () => {
    expect(button).toBeTruthy();
  });

  it('should have default type="button"', () => {
    expect(button.getAttribute('type')).toBe('button');
  });

  describe('Variants', () => {
    it('should apply primary variant classes', () => {
      component.variant = 'primary';
      fixture.detectChanges();
      expect(button.className).toContain('bg-primary-vibrant');
      expect(button.className).toContain('text-white');
    });

    it('should apply secondary variant classes', () => {
      component.variant = 'secondary';
      fixture.detectChanges();
      expect(button.className).toContain('bg-surface-light');
      expect(button.className).toContain('border-2');
    });

    it('should apply outline variant classes', () => {
      component.variant = 'outline';
      fixture.detectChanges();
      expect(button.className).toContain('bg-transparent');
      expect(button.className).toContain('border-primary-vibrant');
    });

    it('should apply ghost variant classes', () => {
      component.variant = 'ghost';
      fixture.detectChanges();
      expect(button.className).toContain('bg-transparent');
      expect(button.className).toContain('hover:bg-bg-light');
    });
  });

  describe('Sizes', () => {
    it('should apply small size classes', () => {
      component.size = 'sm';
      fixture.detectChanges();
      expect(button.className).toContain('py-2');
      expect(button.className).toContain('px-4');
      expect(button.className).toContain('text-sm');
    });

    it('should apply medium size classes', () => {
      component.size = 'md';
      fixture.detectChanges();
      expect(button.className).toContain('py-3');
      expect(button.className).toContain('px-6');
      expect(button.className).toContain('text-base');
    });

    it('should apply large size classes', () => {
      component.size = 'lg';
      fixture.detectChanges();
      expect(button.className).toContain('py-4');
      expect(button.className).toContain('px-8');
      expect(button.className).toContain('text-lg');
      expect(button.className).toContain('shadow-lg');
    });
  });

  describe('States', () => {
    it('should apply loading state', () => {
      component.loading = true;
      fixture.detectChanges();
      expect(button.className).toContain('cursor-wait');
      expect(button.className).toContain('opacity-75');
      expect(button.getAttribute('aria-busy')).toBe('true');
    });

    it('should apply disabled state', () => {
      component.disabled = true;
      fixture.detectChanges();
      expect(button.getAttribute('disabled')).toBe('true');
      expect(button.getAttribute('aria-disabled')).toBe('true');
      expect(button.className).toContain('disabled:opacity-50');
      expect(button.className).toContain('disabled:cursor-not-allowed');
    });

    it('should disable button when loading', () => {
      component.loading = true;
      fixture.detectChanges();
      expect(button.getAttribute('disabled')).toBe('true');
    });
  });

  describe('Full Width', () => {
    it('should apply full width class', () => {
      component.fullWidth = true;
      fixture.detectChanges();
      expect(button.className).toContain('w-full');
    });

    it('should not apply full width class by default', () => {
      expect(button.className).not.toContain('w-full');
    });
  });

  describe('Accessibility', () => {
    it('should have focus ring classes', () => {
      expect(button.className).toContain('focus:ring-2');
      expect(button.className).toContain('focus:ring-offset-2');
    });

    it('should have focus outline none', () => {
      expect(button.className).toContain('focus:outline-none');
    });

    it('should set aria-busy when loading', () => {
      component.loading = true;
      fixture.detectChanges();
      expect(button.getAttribute('aria-busy')).toBe('true');
    });

    it('should set aria-disabled when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();
      expect(button.getAttribute('aria-disabled')).toBe('true');
    });
  });

  describe('Base Classes', () => {
    it('should have base utility classes', () => {
      expect(button.className).toContain('inline-flex');
      expect(button.className).toContain('items-center');
      expect(button.className).toContain('justify-center');
      expect(button.className).toContain('font-semibold');
      expect(button.className).toContain('rounded-full');
      expect(button.className).toContain('transition-all');
      expect(button.className).toContain('duration-300');
    });
  });
});
