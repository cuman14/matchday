import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OverlayComponent } from './overlay.component';
import { OverlayService } from './overlay.service';

@Component({
  standalone: true,
  imports: [OverlayComponent],
  template: `
    <app-overlay>
      <div class="test-content">Test Content</div>
    </app-overlay>
  `,
})
class TestHostComponent {}

describe('OverlayComponent', () => {
  let component: OverlayComponent;
  let fixture: ComponentFixture<OverlayComponent>;
  let service: OverlayService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverlayComponent],
      providers: [OverlayService],
    }).compileComponents();

    fixture = TestBed.createComponent(OverlayComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(OverlayService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not show overlay initially', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.overlay-backdrop')).toBeNull();
  });

  it('should show overlay when service.show() is called', () => {
    service.show();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.overlay-backdrop')).toBeTruthy();
  });

  it('should hide overlay when service.hide() is called', () => {
    service.show();
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('.overlay-backdrop')
    ).toBeTruthy();

    service.hide();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.overlay-backdrop')).toBeNull();
  });

  it('should show close button by default', () => {
    service.show();
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector('.overlay-close');
    expect(closeButton).toBeTruthy();
  });

  it('should hide close button when config.showCloseButton is false', () => {
    service.show({ showCloseButton: false });
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector('.overlay-close');
    expect(closeButton).toBeNull();
  });

  it('should call hide() when close button is clicked', () => {
    const hideSpy = vi.spyOn(service, 'hide');
    service.show();
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector(
      '.overlay-close'
    ) as HTMLButtonElement;
    closeButton.click();

    expect(hideSpy).toHaveBeenCalled();
  });

  it('should call hide() when backdrop is clicked and closeOnBackdropClick is true', () => {
    const hideSpy = vi.spyOn(service, 'hide');
    service.show({ closeOnBackdropClick: true });
    fixture.detectChanges();

    const backdrop = fixture.nativeElement.querySelector(
      '.overlay-backdrop'
    ) as HTMLElement;
    backdrop.click();

    expect(hideSpy).toHaveBeenCalled();
  });

  it('should not call hide() when backdrop is clicked and closeOnBackdropClick is false', () => {
    const hideSpy = vi.spyOn(service, 'hide');
    service.show({ closeOnBackdropClick: false });
    fixture.detectChanges();

    const backdrop = fixture.nativeElement.querySelector(
      '.overlay-backdrop'
    ) as HTMLElement;
    backdrop.click();

    expect(hideSpy).not.toHaveBeenCalled();
  });

  it('should not close when content is clicked', () => {
    const hideSpy = vi.spyOn(service, 'hide');
    service.show({ closeOnBackdropClick: true });
    fixture.detectChanges();

    const content = fixture.nativeElement.querySelector(
      '.overlay-content'
    ) as HTMLElement;
    content.click();

    expect(hideSpy).not.toHaveBeenCalled();
  });

  it('should project content', async () => {
    const hostFixture = TestBed.createComponent(TestHostComponent);
    service.show();
    hostFixture.detectChanges();

    const content = hostFixture.nativeElement.querySelector('.test-content');
    expect(content).toBeTruthy();
    expect(content?.textContent).toBe('Test Content');
  });
});
