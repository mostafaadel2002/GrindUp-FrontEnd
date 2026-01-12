import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminWorkoutPlans } from './admin-workout-plans';

describe('AdminWorkoutPlans', () => {
  let component: AdminWorkoutPlans;
  let fixture: ComponentFixture<AdminWorkoutPlans>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminWorkoutPlans]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminWorkoutPlans);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
