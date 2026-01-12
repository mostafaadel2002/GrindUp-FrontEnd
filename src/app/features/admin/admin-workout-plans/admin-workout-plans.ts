import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  WorkoutPlanService,
  WorkoutPlanDto,
  WorkoutPlanCreateDto,
  WorkoutPlanUpdateDto,
} from '../../../core/services/workout-plan';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-workout-plans',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-workout-plans.html',
  styleUrls: ['./admin-workout-plans.css'],
})
export class AdminWorkoutPlansComponent implements OnInit {
  plans: WorkoutPlanDto[] = [];
  isLoading = false;
  isSaving = false;
  errorMessage = '';

  editingId: number | null = null;

  formModel: {
    name: string;
    description: string;
    level: string;
    goal: string;
    durationWeeks: number | null;
  } = this.getEmptyForm();

  constructor(private workoutPlanService: WorkoutPlanService) {}

  ngOnInit(): void {
    this.loadPlans();
  }

  private getEmptyForm() {
    return {
      name: '',
      description: '',
      level: '',
      goal: '',
      durationWeeks: null,
    };
  }

  loadPlans(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.workoutPlanService.getAll().subscribe({
      next: (data) => {
        this.plans = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load workout plans.';
        this.isLoading = false;
      },
    });
  }

  startCreate(): void {
    this.editingId = null;
    this.formModel = this.getEmptyForm();
  }

  startEdit(plan: WorkoutPlanDto): void {
    this.editingId = plan.id;
    this.formModel = {
      name: plan.name,
      description: plan.description ?? '',
      level: plan.level ?? '',
      goal: plan.goal ?? '',
      durationWeeks: plan.durationWeeks ?? null,
    };
  }

  cancelEdit(): void {
    this.editingId = null;
    this.formModel = this.getEmptyForm();
    this.errorMessage = '';
  }

  save(): void {
    if (!this.formModel.name.trim()) return;

    this.isSaving = true;
    this.errorMessage = '';

    const payload: WorkoutPlanCreateDto | WorkoutPlanUpdateDto = {
      name: this.formModel.name,
      description: this.formModel.description,
      level: this.formModel.level,
      goal: this.formModel.goal || null,
      durationWeeks: this.formModel.durationWeeks,
    };

    if (this.editingId === null) {
      this.workoutPlanService
        .create(payload as WorkoutPlanCreateDto)
        .subscribe({
          next: () => {
            this.isSaving = false;
            this.formModel = this.getEmptyForm();
            this.loadPlans();
          },
          error: (err) => {
            console.error(err);
            this.isSaving = false;
            this.errorMessage = 'Failed to create plan.';
          },
        });
    } else {
      this.workoutPlanService
        .update(this.editingId, payload as WorkoutPlanUpdateDto)
        .subscribe({
          next: () => {
            this.isSaving = false;
            this.editingId = null;
            this.formModel = this.getEmptyForm();
            this.loadPlans();
          },
          error: (err) => {
            console.error(err);
            this.isSaving = false;
            this.errorMessage = 'Failed to update plan.';
          },
        });
    }
  }

  delete(plan: WorkoutPlanDto): void {
    const ok = confirm(`Delete plan "${plan.name}" ?`);
    if (!ok) return;

    this.workoutPlanService.delete(plan.id).subscribe({
      next: () => {
        this.plans = this.plans.filter((p) => p.id !== plan.id);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to delete plan.';
      },
    });
  }
}
