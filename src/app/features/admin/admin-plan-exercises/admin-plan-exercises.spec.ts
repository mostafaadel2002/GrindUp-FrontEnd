import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPlanExercises } from './admin-plan-exercises';

describe('AdminPlanExercises', () => {
  let component: AdminPlanExercises;
  let fixture: ComponentFixture<AdminPlanExercises>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPlanExercises]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminPlanExercises);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
