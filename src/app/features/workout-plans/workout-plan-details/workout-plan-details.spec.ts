import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkoutPlanDetails } from './workout-plan-details';

describe('WorkoutPlanDetails', () => {
  let component: WorkoutPlanDetails;
  let fixture: ComponentFixture<WorkoutPlanDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkoutPlanDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkoutPlanDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
