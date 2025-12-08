import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { PlatformService } from './platform.service';

describe('PlatformService', () => {
  let service: PlatformService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PlatformService,
        { provide: PLATFORM_ID, useValue: 'browser' },
      ],
    });
    service = TestBed.inject(PlatformService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('isNative', () => {
    it('should return false when Capacitor is not available', () => {
      // @ts-expect-error - testing window.Capacitor
      delete window.Capacitor;
      expect(service.isNative()).toBe(false);
    });

    it('should return true when Capacitor is available', () => {
      // @ts-expect-error - mocking window.Capacitor
      window.Capacitor = {};
      expect(service.isNative()).toBe(true);
      // @ts-expect-error - cleanup
      delete window.Capacitor;
    });
  });

  describe('isWeb', () => {
    it('should return true when not running in Capacitor', () => {
      // @ts-expect-error - testing window.Capacitor
      delete window.Capacitor;
      expect(service.isWeb()).toBe(true);
    });

    it('should return false when running in Capacitor', () => {
      // @ts-expect-error - mocking window.Capacitor
      window.Capacitor = {};
      expect(service.isWeb()).toBe(false);
      // @ts-expect-error - cleanup
      delete window.Capacitor;
    });
  });

  describe('isMobile', () => {
    it('should return true when running in Capacitor', () => {
      // @ts-expect-error - mocking window.Capacitor
      window.Capacitor = {};
      expect(service.isMobile()).toBe(true);
      // @ts-expect-error - cleanup
      delete window.Capacitor;
    });

    // Note: Testing mobile user agent detection would require mocking navigator.userAgent
    // which is read-only in most test environments
  });

  describe('isDesktop', () => {
    it('should return true when running in desktop browser', () => {
      // @ts-expect-error - testing window.Capacitor
      delete window.Capacitor;
      // Assuming default test environment has desktop user agent
      expect(service.isDesktop()).toBe(true);
    });

    it('should return false when running in Capacitor', () => {
      // @ts-expect-error - mocking window.Capacitor
      window.Capacitor = {};
      expect(service.isDesktop()).toBe(false);
      // @ts-expect-error - cleanup
      delete window.Capacitor;
    });
  });
});
