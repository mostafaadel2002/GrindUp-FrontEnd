import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ExerciseService,
  ExerciseDto,
  ExerciseCreateDto,
  ExerciseUpdateDto,
} from '../../../core/services/exercise';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-exercises',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-exercises.html',
  styleUrls: ['./admin-exercises.css'],
})
export class AdminExercisesComponent implements OnInit {
  exercises: ExerciseDto[] = [];
  isLoading = false;
  isSaving = false;
  errorMessage = '';

  editingId: number | null = null;

  formModel: {
    name: string;
    muscleGroup: string;
    description: string;
    videoUrl: string;
    isAdvanced: boolean;
  } = this.getEmptyForm();

  constructor(private exerciseService: ExerciseService) {}

  ngOnInit(): void {
    this.loadExercises();
  }

  private getEmptyForm() {
    return {
      name: '',
      muscleGroup: '',
      description: '',
      videoUrl: '',
      isAdvanced: false,
    };
  }

  loadExercises(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.exerciseService.getAll().subscribe({
      next: (data) => {
        this.exercises = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load exercises.';
        this.isLoading = false;
      },
    });
  }

  startCreate(): void {
    this.editingId = null;
    this.formModel = this.getEmptyForm();
  }

  startEdit(ex: ExerciseDto): void {
    this.editingId = ex.id;
    this.formModel = {
      name: ex.name,
      muscleGroup: ex.muscleGroup ?? '',
      description: ex.description ?? '',
      videoUrl: ex.videoUrl ?? '',
      isAdvanced: ex.isAdvanced,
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

    const payload: ExerciseCreateDto | ExerciseUpdateDto = {
      name: this.formModel.name,
      muscleGroup: this.formModel.muscleGroup,
      description: this.formModel.description,
      videoUrl: this.formModel.videoUrl,
      isAdvanced: this.formModel.isAdvanced,
    };

    // Create
    if (this.editingId === null) {
      this.exerciseService.create(payload as ExerciseCreateDto).subscribe({
        next: () => {
          this.isSaving = false;
          this.formModel = this.getEmptyForm();
          this.loadExercises();
        },
        error: (err) => {
          console.error(err);
          this.isSaving = false;
          this.errorMessage = 'Failed to create exercise.';
        },
      });
    } else {
      // Update
      this.exerciseService
        .update(this.editingId, payload as ExerciseUpdateDto)
        .subscribe({
          next: () => {
            this.isSaving = false;
            this.editingId = null;
            this.formModel = this.getEmptyForm();
            this.loadExercises();
          },
          error: (err) => {
            console.error(err);
            this.isSaving = false;
            this.errorMessage = 'Failed to update exercise.';
          },
        });
    }
  }

  delete(ex: ExerciseDto): void {
    const ok = confirm(`Delete exercise "${ex.name}" ?`);
    if (!ok) return;

    this.exerciseService.delete(ex.id).subscribe({
      next: () => {
        this.exercises = this.exercises.filter((e) => e.id !== ex.id);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to delete exercise.';
      },
    });
  }
}
