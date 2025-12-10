import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { DesktopShellComponent } from './desktop-shell.component';

describe('DesktopShellComponent', () => {
  let component: DesktopShellComponent;
  let fixture: ComponentFixture<DesktopShellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesktopShellComponent],
      providers: [{ provide: ActivatedRoute, useValue: { params: of({}) } }],
    }).compileComponents();

    fixture = TestBed.createComponent(DesktopShellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
