import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkoutPlansList } from './workout-plans-list';

describe('WorkoutPlansList', () => {
  let component: WorkoutPlansList;
  let fixture: ComponentFixture<WorkoutPlansList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkoutPlansList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkoutPlansList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
