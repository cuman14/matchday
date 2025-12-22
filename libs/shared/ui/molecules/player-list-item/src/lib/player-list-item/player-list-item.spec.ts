import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlayerListItemComponent } from './player-list-item.component';

describe('PlayerListItemComponent', () => {
  let component: PlayerListItemComponent;
  let fixture: ComponentFixture<PlayerListItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerListItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PlayerListItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('name', 'Lionel Messi');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the player name', () => {
    const nameElement = fixture.nativeElement.querySelector(
      '.ui-player-list-item-name'
    );
    expect(nameElement.textContent).toBe('Lionel Messi');
  });

  it('should display the subtitle when provided', () => {
    fixture.componentRef.setInput('subtitle', 'Delantero');
    fixture.detectChanges();
    const subtitleElement = fixture.nativeElement.querySelector(
      '.ui-player-list-item-subtitle'
    );
    expect(subtitleElement.textContent).toBe('Delantero');
  });

  it('should be clickable by default', () => {
    expect(component.clickable()).toBe(true);
  });

  it('should emit itemClick when clicked and clickable', () => {
    const clickSpy = jest.fn();
    component.itemClick.subscribe(clickSpy);

    const card = fixture.nativeElement.querySelector('ui-card');
    card.click();

    expect(clickSpy).toHaveBeenCalled();
  });

  it('should not emit itemClick when clicked and not clickable', () => {
    fixture.componentRef.setInput('clickable', false);
    fixture.detectChanges();

    const clickSpy = jest.fn();
    component.itemClick.subscribe(clickSpy);

    component.handleClick();

    expect(clickSpy).not.toHaveBeenCalled();
  });

  it('should have tabindex when clickable', () => {
    const card = fixture.nativeElement.querySelector('ui-card');
    expect(card.getAttribute('tabindex')).toBe('0');
  });

  it('should not have tabindex when not clickable', () => {
    fixture.componentRef.setInput('clickable', false);
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('ui-card');
    expect(card.getAttribute('tabindex')).toBeNull();
  });

  it('should have role button when clickable', () => {
    const card = fixture.nativeElement.querySelector('ui-card');
    expect(card.getAttribute('role')).toBe('button');
  });

  it('should apply clickable class when clickable', () => {
    const card = fixture.nativeElement.querySelector('ui-card');
    expect(card.classList.contains('ui-player-list-item-clickable')).toBe(true);
  });
});
