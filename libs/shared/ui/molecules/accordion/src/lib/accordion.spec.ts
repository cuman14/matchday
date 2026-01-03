import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccordionComponent } from './accordion.component';

describe('AccordionComponent', () => {
  let component: AccordionComponent;
  let fixture: ComponentFixture<AccordionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccordionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccordionComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Confirmados');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display title', () => {
    const title = fixture.nativeElement.querySelector('.ui-accordion-title');
    expect(title.textContent).toContain('Confirmados');
  });

  it('should display count when provided', () => {
    fixture.componentRef.setInput('count', 5);
    fixture.detectChanges();
    const count = fixture.nativeElement.querySelector('.ui-accordion-count');
    expect(count.textContent).toBe('(5)');
  });

  it('should toggle expanded state', () => {
    const details = fixture.nativeElement.querySelector('details');

    // Open
    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    expect(component.expanded()).toBe(true);

    // Close
    details.open = false;
    details.dispatchEvent(new Event('toggle'));
    expect(component.expanded()).toBe(false);
  });
});
