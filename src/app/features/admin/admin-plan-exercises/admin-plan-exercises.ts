import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  WorkoutPlanService,
  WorkoutPlanExerciseCreateDto,
} from '../../../core/services/workout-plan';
import { ExerciseService, ExerciseDto } from '../../../core/services/exercise';
import { FormsModule } from '@angular/forms';

interface PlanExerciseRow {
  exerciseId: number | null;
  order: number;
  sets: number | null;
  reps: number | null;
}

@Component({
  selector: 'app-admin-plan-exercises',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-plan-exercises.html',
  styleUrls: ['./admin-plan-exercises.css'],
})
export class AdminPlanExercisesComponent implements OnInit {
  planId!: number;
  isLoading = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  exercises: ExerciseDto[] = [];

  rows: PlanExerciseRow[] = [
    { exerciseId: null, order: 1, sets: null, reps: null },
  ];

  constructor(
    private route: ActivatedRoute,
    private workoutPlanService: WorkoutPlanService,
    private exerciseService: ExerciseService
  ) {}

  ngOnInit(): void {
    this.planId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadExercises();
  }

  loadExercises(): void {
    this.isLoading = true;
    this.exerciseService.getAll().subscribe({
      next: (data) => {
        this.exercises = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load exercises list.';
        this.isLoading = false;
      },
    });
  }

  addRow(): void {
    this.rows.push({
      exerciseId: null,
      order: this.rows.length + 1,
      sets: null,
      reps: null,
    });
  }

  removeRow(index: number): void {
    this.rows.splice(index, 1);
  }

  save(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.isSaving = true;

    const payload: WorkoutPlanExerciseCreateDto[] = this.rows
      .filter((r) => r.exerciseId != null)
      .map((r) => ({
        exerciseId: r.exerciseId!,
        order: r.order,
        sets: r.sets,
        reps: r.reps,
      }));

    if (!payload.length) {
      this.isSaving = false;
      this.errorMessage = 'Please select at least one exercise.';
      return;
    }

    this.workoutPlanService.addExercisesToPlan(this.planId, payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.successMessage = 'Plan exercises saved successfully.';
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        this.errorMessage = 'Failed to save plan exercises.';
      },
    });
  }
}
