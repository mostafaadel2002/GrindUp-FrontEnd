import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {
  WorkoutPlanService,
  WorkoutPlanDetailsDto,
} from '../../../core/services/workout-plan';

@Component({
  selector: 'app-workout-plan-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './workout-plan-details.html',
  styleUrls: ['./workout-plan-details.css'],
})
export class WorkoutPlanDetailsComponent implements OnInit {
  planId!: number;
  plan: WorkoutPlanDetailsDto | null = null;

  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private workoutPlanService: WorkoutPlanService
  ) {}

  ngOnInit(): void {
    this.planId = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(this.planId)) {
      this.errorMessage = 'Invalid workout plan id.';
      return;
    }
    this.loadDetails();
  }

  loadDetails(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.workoutPlanService.getDetails(this.planId).subscribe({
      next: (data) => {
        this.plan = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load workout plan details.';
        this.isLoading = false;
      },
    });
  }
}
