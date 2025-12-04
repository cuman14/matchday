import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManagerDashboardComponent } from './manager-dashboard.component';

describe('ManagerDashboardComponent', () => {
  let component: ManagerDashboardComponent;
  let fixture: ComponentFixture<ManagerDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagerDashboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ManagerDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display team name', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Team Name F.C.');
  });

  it('should display next match information', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Próximo Partido');
    expect(compiled.textContent).toContain('Rival Team FC');
  });

  it('should display callup status', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Estado de la Convocatoria');
    expect(compiled.textContent).toContain('10');
    expect(compiled.textContent).toContain('15');
  });

  it('should calculate confirmation percentage correctly', () => {
    expect(component.confirmationPercentage).toBe(67);
  });

  it('should display formation information', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Alineación del Equipo');
    expect(compiled.textContent).toContain('4-4-2');
  });
});
