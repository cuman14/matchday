import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { MobileShellComponent } from './mobile-shell.component';

describe('MobileShellComponent', () => {
  let component: MobileShellComponent;
  let fixture: ComponentFixture<MobileShellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileShellComponent],
      providers: [{ provide: ActivatedRoute, useValue: { params: of({}) } }],
    }).compileComponents();

    fixture = TestBed.createComponent(MobileShellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
