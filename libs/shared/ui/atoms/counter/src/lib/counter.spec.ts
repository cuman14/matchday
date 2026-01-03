import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default inputs', () => {
    expect(component.value()).toBe(0);
    expect(component.min()).toBe(0);
    expect(component.max()).toBe(99);
    expect(component.disabled()).toBe(false);
  });

  it('should increment value', () => {
    component.increment();
    expect(component.value()).toBe(1);
  });

  it('should decrement value', () => {
    component.value.set(5);
    component.decrement();
    expect(component.value()).toBe(4);
  });

  it('should not decrement below min', () => {
    component.value.set(0);
    component.decrement();
    expect(component.value()).toBe(0);
  });

  it('should not increment above max', () => {
    fixture.componentRef.setInput('max', 5);
    component.value.set(5);
    component.increment();
    expect(component.value()).toBe(5);
  });
});
