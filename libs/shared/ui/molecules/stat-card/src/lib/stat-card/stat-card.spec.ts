import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatCardComponent } from './stat-card.component';

describe('StatCardComponent', () => {
  let component: StatCardComponent;
  let fixture: ComponentFixture<StatCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('label', 'Total de Jugadores');
    fixture.componentRef.setInput('value', '18/25');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the label', () => {
    const labelElement = fixture.nativeElement.querySelector(
      '.ui-stat-card-label'
    );
    expect(labelElement.textContent).toBe('Total de Jugadores');
  });

  it('should display the value', () => {
    const valueElement = fixture.nativeElement.querySelector(
      '.ui-stat-card-value'
    );
    expect(valueElement.textContent).toBe('18/25');
  });

  it('should have default valueColor as primary', () => {
    expect(component.valueColor()).toBe('primary');
  });

  it('should apply correct color class for primary', () => {
    const valueElement = fixture.nativeElement.querySelector(
      '.ui-stat-card-value'
    );
    expect(valueElement.classList.contains('ui-stat-card-value-primary')).toBe(
      true
    );
  });

  it('should apply correct color class when valueColor changes', () => {
    fixture.componentRef.setInput('valueColor', 'success');
    fixture.detectChanges();
    const valueElement = fixture.nativeElement.querySelector(
      '.ui-stat-card-value'
    );
    expect(valueElement.classList.contains('ui-stat-card-value-success')).toBe(
      true
    );
  });

  it('should apply warning color class', () => {
    fixture.componentRef.setInput('valueColor', 'warning');
    fixture.detectChanges();
    const valueElement = fixture.nativeElement.querySelector(
      '.ui-stat-card-value'
    );
    expect(valueElement.classList.contains('ui-stat-card-value-warning')).toBe(
      true
    );
  });

  it('should apply danger color class', () => {
    fixture.componentRef.setInput('valueColor', 'danger');
    fixture.detectChanges();
    const valueElement = fixture.nativeElement.querySelector(
      '.ui-stat-card-value'
    );
    expect(valueElement.classList.contains('ui-stat-card-value-danger')).toBe(
      true
    );
  });
});
