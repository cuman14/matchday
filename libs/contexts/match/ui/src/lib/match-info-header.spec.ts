import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatchInfoHeaderComponent } from './match-info-header.component';

describe('MatchInfoHeaderComponent', () => {
  let component: MatchInfoHeaderComponent;
  let fixture: ComponentFixture<MatchInfoHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchInfoHeaderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MatchInfoHeaderComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('rival', 'Titanes FC');
    fixture.componentRef.setInput('date', 'Sábado, 25 de Mayo');
    fixture.componentRef.setInput('time', '16:00h');
    fixture.componentRef.setInput('location', 'Campo Municipal');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display rival name', () => {
    const rival = fixture.nativeElement.querySelector('.match-info-rival');
    expect(rival.textContent).toContain('Titanes FC');
  });

  it('should display match details', () => {
    const details = fixture.nativeElement.querySelector('.match-info-details');
    expect(details.textContent).toContain('Sábado, 25 de Mayo');
    expect(details.textContent).toContain('16:00h');
    expect(details.textContent).toContain('Campo Municipal');
  });
});
