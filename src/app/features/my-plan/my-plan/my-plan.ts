import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  UserWorkoutPlanService,
  UserWorkoutPlanDto,
} from '../../../core/services/user-workout-plan';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-my-plan',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-plan.html',
  styleUrls: ['./my-plan.css'],
})
export class MyPlanComponent implements OnInit {
  activePlan: UserWorkoutPlanDto | null = null;
  isLoading = false;
  isRemoving = false;
  errorMessage = '';

  constructor(private userWorkoutPlanService: UserWorkoutPlanService) {}

  ngOnInit(): void {
    this.loadActivePlan();
  }

  loadActivePlan(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userWorkoutPlanService.getActive().subscribe({
      next: (plan) => {
        this.activePlan = plan;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load your current plan.';
        this.isLoading = false;
      },
    });
  }

  onRemovePlan(): void {
    if (!this.activePlan) return;

    const confirmDelete = confirm(
      'Are you sure you want to remove this workout plan from your profile?'
    );
    if (!confirmDelete) return;

    this.isRemoving = true;
    this.errorMessage = '';

    this.userWorkoutPlanService.deletePlan(this.activePlan.id).subscribe({
      next: () => {
        this.isRemoving = false;
        this.activePlan = null; // عشان تظهر رسالة "no active plan"
      },
      error: (err) => {
        console.error(err);
        this.isRemoving = false;
        this.errorMessage = 'Failed to remove your current plan.';
      },
    });
  }
}
