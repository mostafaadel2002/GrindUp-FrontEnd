// src/app/features/workout-plans/my-custom-plans/my-custom-plans.component.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  CustomWorkoutPlannnnService,
  CustomWorkoutPlanDto,
  CustomWorkoutPlanUpdateDto,
} from '../../../core/services/custom-workout-plannnn';

@Component({
  selector: 'app-my-custom-plans',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './my-custom-plans.html',
  styleUrls: ['./my-custom-plans.css'],
})
export class MyCustomPlansComponent implements OnInit {
  myPlans: CustomWorkoutPlanDto[] = [];
  isLoading = false;
  isSaving = false;
  errorMessage = '';

  // الخطة اللي بعمل لها Edit حاليًا
  editingPlanId: number | null = null;
  editModel: CustomWorkoutPlanUpdateDto = {
    name: '',
    description: '',
    level: '',
    goal: '',
    durationWeeks: 4,
  };

  constructor(private customPlansService: CustomWorkoutPlannnnService) {}

  ngOnInit(): void {
    this.loadMyPlans();
  }

  loadMyPlans(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.customPlansService.getMyPlans().subscribe({
      next: (plans) => {
        this.myPlans = plans;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load your custom plans.';
        this.isLoading = false;
      },
    });
  }

  // فتح مود الـ Edit
  startEdit(plan: CustomWorkoutPlanDto): void {
    this.editingPlanId = plan.id;
    this.editModel = {
      name: plan.name,
      description: plan.description ?? '',
      level: plan.level ?? '',
      goal: plan.goal ?? '',
      durationWeeks: plan.durationWeeks ?? 4,
    };
  }

  cancelEdit(): void {
    this.editingPlanId = null;
    this.errorMessage = '';
  }

  saveEdit(): void {
    if (this.editingPlanId == null) return;

    this.isSaving = true;
    this.errorMessage = '';

    this.customPlansService
      .updateMyPlan(this.editingPlanId, this.editModel)
      .subscribe({
        next: () => {
          this.isSaving = false;
          this.editingPlanId = null;
          this.loadMyPlans(); // رجّع الليست بعد التعديل
        },
        error: (err) => {
          console.error(err);
          this.isSaving = false;
          this.errorMessage = 'Failed to update plan.';
        },
      });
  }

  deletePlan(plan: CustomWorkoutPlanDto): void {
    const ok = confirm(`Are you sure you want to delete plan "${plan.name}" ?`);
    if (!ok) return;

    this.customPlansService.deleteMyPlan(plan.id).subscribe({
      next: () => {
        this.myPlans = this.myPlans.filter((p) => p.id !== plan.id);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to delete plan.';
      },
    });
  }
}
