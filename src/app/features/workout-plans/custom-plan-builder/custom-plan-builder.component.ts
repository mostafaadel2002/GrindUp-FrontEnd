// src/app/features/workout-plans/custom-plan-builder/custom-plan-builder.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormArray,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

import { ExerciseService, ExerciseDto } from '../../../core/services/exercise';
import {
  CustomWorkoutPlanService,
  CustomPlanCreateDto,
  CustomPlanExerciseCreateDto,
} from '../../../core/services/custom-workout-plan';

@Component({
  selector: 'app-custom-plan-builder',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom-plan-builder.component.html',
  styleUrls: ['./custom-plan-builder.component.css'],
})
export class CustomPlanBuilderComponent implements OnInit {
  planForm!: FormGroup;

  exercises: ExerciseDto[] = [];
  isLoadingExercises = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private exerciseService: ExerciseService,
    private customPlanService: CustomWorkoutPlanService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadExercises();
  }

  private initForm(): void {
    this.planForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      level: ['Beginner', Validators.required],
      goal: ['Lose fat', Validators.required],
      durationWeeks: [4, [Validators.required, Validators.min(1)]],
      selectedExercises: this.fb.array([]),
    });
  }

  get selectedExercises(): FormArray {
    return this.planForm.get('selectedExercises') as FormArray;
  }

  private loadExercises(): void {
    this.isLoadingExercises = true;
    this.exerciseService.getAll().subscribe({
      next: (data) => {
        this.exercises = data;
        this.isLoadingExercises = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load exercises.';
        this.isLoadingExercises = false;
      },
    });
  }

  onToggleExercise(ex: ExerciseDto, event: Event): void {
    const input = event.target as HTMLInputElement | null;
    if (!input) {
      return;
    }

    const checked = input.checked;

    if (checked) {
      // أضف التمرين للـ FormArray
      this.selectedExercises.push(
        this.fb.group({
          exerciseId: [ex.id, Validators.required],
          order: [
            this.selectedExercises.length + 1,
            [Validators.required, Validators.min(1)],
          ],
          sets: [3, [Validators.min(1)]],
          reps: [10, [Validators.min(1)]],
          name: [ex.name],
        })
      );
    } else {
      // شيله من الـ FormArray
      const index = this.selectedExercises.value.findIndex(
        (x: any) => x.exerciseId === ex.id
      );
      if (index !== -1) {
        this.selectedExercises.removeAt(index);
      }
    }
  }

  isExerciseSelected(exId: number): boolean {
    return (
      this.selectedExercises.value.findIndex(
        (x: any) => x.exerciseId === exId
      ) !== -1
    );
  }

  // ✅ دالة ترجع FormGroup للتمرين علشان نستخدمها في [formGroup]
  getExerciseGroup(exId: number): FormGroup | null {
    const fa = this.selectedExercises;
    const index = fa.value.findIndex((x: any) => x.exerciseId === exId);
    if (index === -1) {
      return null;
    }
    return fa.at(index) as FormGroup;
  }

  onSubmit(): void {
    if (this.planForm.invalid || this.selectedExercises.length === 0) {
      this.errorMessage =
        'Please fill required fields and select at least one exercise.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.isSaving = true;

    const formValue = this.planForm.value;

    const exercisesPayload: CustomPlanExerciseCreateDto[] =
      this.selectedExercises.value.map((x: any, idx: number) => ({
        exerciseId: x.exerciseId,
        order: x.order ?? idx + 1,
        sets: x.sets ?? null,
        reps: x.reps ?? null,
      }));

    const payload: CustomPlanCreateDto = {
      name: formValue.name,
      description: formValue.description || null,
      level: formValue.level,
      goal: formValue.goal,
      durationWeeks: formValue.durationWeeks,
      exercises: exercisesPayload,
    };

    this.customPlanService.createMyPlan(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.successMessage = 'Custom workout plan created successfully.';
        this.router.navigate(['/custom-plans/my']);
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        this.errorMessage = 'Failed to save custom workout plan.';
      },
    });
  }
}
