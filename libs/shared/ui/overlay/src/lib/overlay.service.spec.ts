import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { OverlayService } from './overlay.service';

describe('OverlayService', () => {
  let service: OverlayService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OverlayService],
    });
    service = TestBed.inject(OverlayService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with overlay hidden', () => {
    expect(service.isVisible()).toBe(false);
  });

  it('should show overlay when show() is called', () => {
    service.show();
    expect(service.isVisible()).toBe(true);
  });

  it('should hide overlay when hide() is called', () => {
    service.show();
    service.hide();
    expect(service.isVisible()).toBe(false);
  });

  it('should toggle overlay visibility', () => {
    expect(service.isVisible()).toBe(false);
    service.toggle();
    expect(service.isVisible()).toBe(true);
    service.toggle();
    expect(service.isVisible()).toBe(false);
  });

  it('should apply custom config when showing', () => {
    service.show({ closeOnBackdropClick: false, showCloseButton: false });
    expect(service.config().closeOnBackdropClick).toBe(false);
    expect(service.config().showCloseButton).toBe(false);
  });

  it('should merge config with defaults', () => {
    service.show({ closeOnBackdropClick: false });
    expect(service.config().closeOnBackdropClick).toBe(false);
    expect(service.config().showCloseButton).toBe(true); // default value
  });

  it('should have default config values', () => {
    const config = service.config();
    expect(config.closeOnBackdropClick).toBe(true);
    expect(config.showCloseButton).toBe(true);
  });
});
