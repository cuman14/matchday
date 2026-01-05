import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuickActionsComponent } from './quick-actions.component';

describe('QuickActionsComponent', () => {
  let component: QuickActionsComponent;
  let fixture: ComponentFixture<QuickActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuickActionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(QuickActionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit reminder when record button is clicked', () => {
    const spy = vi.spyOn(component.reminder, 'emit');
    const button = fixture.nativeElement.querySelectorAll('ui-button')[0];
    button.click();
    expect(spy).toHaveBeenCalled();
  });

  it('should emit refresh when refresh button is clicked', () => {
    const spy = vi.spyOn(component.refresh, 'emit');
    const button = fixture.nativeElement.querySelectorAll('ui-button')[1];
    button.click();
    expect(spy).toHaveBeenCalled();
  });
});
