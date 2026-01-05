import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScoreInputComponent } from './score-input.component';

describe('ScoreInputComponent', () => {
  let component: ScoreInputComponent;
  let fixture: ComponentFixture<ScoreInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScoreInputComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ScoreInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default inputs', () => {
    expect(component.placeholder()).toBe('-');
    expect(component.min()).toBe(0);
    expect(component.max()).toBe(99);
    expect(component.disabled()).toBe(false);
  });

  it('should render input element with correct attributes', () => {
    const input = fixture.nativeElement.querySelector('input');
    expect(input).toBeTruthy();
    expect(input.type).toBe('number');
    expect(input.placeholder).toBe('-');
  });

  it('should update value on input change', async () => {
    const input = fixture.nativeElement.querySelector('input');
    input.value = '3';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(component.value()).toBe(3);
  });
});
