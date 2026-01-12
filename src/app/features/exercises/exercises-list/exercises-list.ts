import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExerciseService, ExerciseDto } from '../../../core/services/exercise';
import {
  UserSettingsService,
  UserSettingsDto,
} from '../../../core/services/user-settings';

@Component({
  selector: 'app-exercises-list',
  templateUrl: './exercises-list.html',
  styleUrls: ['./exercises-list.css'],
  imports: [CommonModule],
})
export class ExercisesListComponent implements OnInit {
  // كل التمارين من الـ API
  private allExercises: ExerciseDto[] = [];

  // التمارين المعروضة بعد الفلترة
  exercises: ExerciseDto[] = [];

  isLoading = false;
  errorMessage = '';

  // من UserSettings
  showAdvancedExercises = true; // default

  constructor(
    private exerciseService: ExerciseService,
    private userSettingsService: UserSettingsService
  ) {}

  ngOnInit(): void {
    this.loadUserSettings();
    this.loadExercises();
  }

  loadUserSettings(): void {
    this.userSettingsService.getMySettings().subscribe({
      next: (settings: UserSettingsDto) => {
        this.showAdvancedExercises = settings?.showAdvancedExercises ?? true;
        this.applyFilter();
      },
      error: (err) => {
        console.error(err);
        // لو حصل مشكلة في الإعدادات، نعرض كل التمارين
        this.showAdvancedExercises = true;
        this.applyFilter();
      },
    });
  }

  loadExercises(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.exerciseService.getAll().subscribe({
      next: (data) => {
        this.allExercises = data;
        this.isLoading = false;
        this.applyFilter();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load exercises.';
        this.isLoading = false;
      },
    });
  }

  private applyFilter(): void {
    if (!this.allExercises) {
      this.exercises = [];
      return;
    }

    if (this.showAdvancedExercises) {
      this.exercises = [...this.allExercises];
    } else {
      this.exercises = this.allExercises.filter((ex) => !ex.isAdvanced);
    }
  }

  onViewDetails(ex: ExerciseDto): void {
    console.log('Exercise details:', ex);
    // ممكن بعدين تعمل route لصفحة details أو modal
  }
}
