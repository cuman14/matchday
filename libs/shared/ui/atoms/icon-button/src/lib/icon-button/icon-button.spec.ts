import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IconButtonComponent } from './icon-button.component';

describe('IconButtonComponent', () => {
  let component: IconButtonComponent;
  let fixture: ComponentFixture<IconButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IconButtonComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('icon', 'chevron-left');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render with default variant ghost', () => {
    expect(component.variant()).toBe('ghost');
  });

  it('should render with default size md', () => {
    expect(component.size()).toBe('md');
  });

  it('should apply correct classes for variant', () => {
    fixture.componentRef.setInput('variant', 'filled');
    fixture.detectChanges();
    expect(component.buttonClasses()).toContain('ui-icon-button-filled');
  });

  it('should apply correct classes for size', () => {
    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    expect(component.buttonClasses()).toContain('ui-icon-button-lg');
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
    expect(component.buttonClasses()).toContain('ui-icon-button-disabled');
  });

  it('should return correct icon size for each size variant', () => {
    fixture.componentRef.setInput('size', 'sm');
    fixture.detectChanges();
    expect(component.iconSize()).toBe(16);

    fixture.componentRef.setInput('size', 'md');
    fixture.detectChanges();
    expect(component.iconSize()).toBe(20);

    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    expect(component.iconSize()).toBe(24);
  });
});
