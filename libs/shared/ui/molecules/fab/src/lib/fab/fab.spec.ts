import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FabComponent } from './fab.component';

describe('FabComponent', () => {
  let component: FabComponent;
  let fixture: ComponentFixture<FabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FabComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FabComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('icon', 'plus');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render with default size lg', () => {
    expect(component.size()).toBe('lg');
  });

  it('should render with default position bottom-right', () => {
    expect(component.position()).toBe('bottom-right');
  });

  it('should apply correct classes for size', () => {
    fixture.componentRef.setInput('size', 'md');
    fixture.detectChanges();
    expect(component.buttonClasses()).toContain('ui-fab-md');
  });

  it('should apply correct classes for position', () => {
    fixture.componentRef.setInput('position', 'bottom-left');
    fixture.detectChanges();
    expect(component.buttonClasses()).toContain('ui-fab-bottom-left');
  });

  it('should emit clicked event when clicked', () => {
    const clickSpy = jest.fn();
    component.clicked.subscribe(clickSpy);

    const button = fixture.nativeElement.querySelector('button');
    button.click();

    expect(clickSpy).toHaveBeenCalled();
  });

  it('should not emit clicked event when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const clickSpy = jest.fn();
    component.clicked.subscribe(clickSpy);

    const button = fixture.nativeElement.querySelector('button');
    button.click();

    expect(clickSpy).not.toHaveBeenCalled();
  });

  it('should apply disabled class when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    expect(component.buttonClasses()).toContain('ui-fab-disabled');
  });

  it('should return correct icon size for each size variant', () => {
    fixture.componentRef.setInput('size', 'md');
    fixture.detectChanges();
    expect(component.iconSize()).toBe(24);

    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    expect(component.iconSize()).toBe(32);
  });
});
