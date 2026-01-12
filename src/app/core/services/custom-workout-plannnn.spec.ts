import { TestBed } from '@angular/core/testing';

import { CustomWorkoutPlannnn } from './custom-workout-plannnn';

describe('CustomWorkoutPlannnn', () => {
  let service: CustomWorkoutPlannnn;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomWorkoutPlannnn);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
