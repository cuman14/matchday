import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatusIndicatorComponent } from './status-indicator.component';

describe('StatusIndicatorComponent', () => {
  let component: StatusIndicatorComponent;
  let fixture: ComponentFixture<StatusIndicatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusIndicatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatusIndicatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have neutral status by default', () => {
    expect(component.status()).toBe('neutral');
  });

  it('should apply correct class for success status', () => {
    fixture.componentRef.setInput('status', 'success');
    fixture.detectChanges();
    expect(component.statusClasses()).toBe('ui-status-indicator--success');
  });

  it('should apply correct class for warning status', () => {
    fixture.componentRef.setInput('status', 'warning');
    fixture.detectChanges();
    expect(component.statusClasses()).toBe('ui-status-indicator--warning');
  });

  it('should apply correct class for error status', () => {
    fixture.componentRef.setInput('status', 'error');
    fixture.detectChanges();
    expect(component.statusClasses()).toBe('ui-status-indicator--error');
  });

  it('should display label', () => {
    fixture.componentRef.setInput('label', 'Confirmado');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(
      compiled.querySelector('.ui-status-indicator__label')?.textContent
    ).toContain('Confirmado');
  });
});
