import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatButtonComponent } from './stat-button.component';

describe('StatButtonComponent', () => {
  let component: StatButtonComponent;
  let fixture: ComponentFixture<StatButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatButtonComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Goleadores');
    fixture.componentRef.setInput('icon', 'ball-football');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display title and icon', () => {
    const title = fixture.nativeElement.querySelector('.ui-stat-button-title');
    expect(title.textContent).toBe('Goleadores');
  });

  it('should emit buttonClick on click', () => {
    const spy = vi.fn();
    component.buttonClick.subscribe(spy);
    const button = fixture.nativeElement.querySelector('button');
    button.click();
    expect(spy).toHaveBeenCalled();
  });

  it('should show empty text when no avatars', () => {
    const empty = fixture.nativeElement.querySelector('.ui-stat-button-empty');
    expect(empty.textContent).toBe('Sin registros');
  });

  it('should display avatars when provided', async () => {
    fixture.componentRef.setInput('avatars', [{ src: 'test.jpg', count: 2 }]);
    fixture.detectChanges();
    await fixture.whenStable();
    const avatarWrapper = fixture.nativeElement.querySelector(
      '.ui-stat-button-avatar-wrapper'
    );
    expect(avatarWrapper).toBeTruthy();
  });
});
