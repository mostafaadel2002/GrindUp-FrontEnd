import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  WorkoutPlanService,
  WorkoutPlanDto,
} from '../../../core/services/workout-plan';
import { UserWorkoutPlanService } from '../../../core/services/user-workout-plan';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-workout-plans-list',
  templateUrl: './workout-plans-list.html',
  styleUrls: ['./workout-plans-list.css'],
  standalone: true,
  imports: [CommonModule, RouterLink],
})
export class WorkoutPlansListComponent implements OnInit {
  workoutPlans: WorkoutPlanDto[] = [];
  isLoading = false;
  errorMessage = '';
  isAssigning = false;

  constructor(
    private workoutPlanService: WorkoutPlanService,
    private userWorkoutPlanService: UserWorkoutPlanService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPlans();
  }

  loadPlans(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.workoutPlanService.getAll().subscribe({
      next: (plans) => {
        this.workoutPlans = plans;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load workout plans.';
        this.isLoading = false;
      },
    });
  }

  onUsePlan(plan: WorkoutPlanDto): void {
    this.isAssigning = true;

    this.userWorkoutPlanService.assignPlan(plan.id).subscribe({
      next: () => {
        this.isAssigning = false;
        // بعد اختيار الخطة نروح على صفحة My Plan
        this.router.navigate(['/my-plan']);
      },
      error: (err) => {
        console.error(err);
        this.isAssigning = false;
        alert('Failed to assign workout plan');
      },
    });
  }
}
