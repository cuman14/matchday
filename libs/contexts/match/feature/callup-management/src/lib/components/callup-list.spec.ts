import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CallupListComponent } from './callup-list.component';

describe('CallupListComponent', () => {
  let component: CallupListComponent;
  let fixture: ComponentFixture<CallupListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CallupListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CallupListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
