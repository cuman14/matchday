import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { TeamRosterComponent } from './team-roster.component';

describe('TeamRosterComponent', () => {
  let component: TeamRosterComponent;
  let fixture: ComponentFixture<TeamRosterComponent>;
  let routerSpy: { navigate: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    routerSpy = {
      navigate: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [TeamRosterComponent],
      providers: [{ provide: Router, useValue: routerSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(TeamRosterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should implement PageConfig interface', () => {
    expect(component.pageTitle).toBe('Gestión de Equipo');
    expect(component.pageShowHeader).toBe(true);
    expect(component.pageEnableRefresh).toBe(true);
  });

  it('should have initial players', () => {
    expect(component.players().length).toBeGreaterThan(0);
  });

  it('should compute total players label', () => {
    expect(component.totalPlayersLabel()).toMatch(/^\d+\/25$/);
  });

  it('should compute player view models', () => {
    const viewModels = component.playerViewModels();
    expect(viewModels.length).toBe(component.players().length);
    expect(viewModels[0]).toHaveProperty('id');
    expect(viewModels[0]).toHaveProperty('name');
    expect(viewModels[0]).toHaveProperty('position');
    expect(viewModels[0]).toHaveProperty('avatarUrl');
  });

  it('should navigate to player detail on goToPlayerDetail', () => {
    component.goToPlayerDetail('1');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/team/players', '1']);
  });

  it('should navigate to add player on goToAddPlayer', () => {
    component.goToAddPlayer();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/team/players/new']);
  });

  it('should have onPageRefresh method', () => {
    expect(typeof component.onPageRefresh).toBe('function');
  });
});
