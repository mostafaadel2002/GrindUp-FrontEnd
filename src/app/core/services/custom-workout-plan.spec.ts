import { TestBed } from '@angular/core/testing';

import { CustomWorkoutPlan } from './custom-workout-plan';

describe('CustomWorkoutPlan', () => {
  let service: CustomWorkoutPlan;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomWorkoutPlan);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
