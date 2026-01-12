import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  UserProgressService,
  UserProgressDto,
  UserProgressCreateDto,
  UserProgressUpdateDto,
} from '../../../core/services/user-progress';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-progress',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './progress-dashboard.html',
  styleUrls: ['./progress-dashboard.css'],
})
export class UserProgressComponent implements OnInit {
  progressList: UserProgressDto[] = [];

  isLoading = false;
  isSaving = false;
  isEditing = false;
  editingId: number | null = null;
  errorMessage = '';

  // الموديل بتاع الفورم (Create + Edit)
  formModel: {
    date: string;
    weightKg?: number | null;
    bodyFatPercent?: number | null;
    durationMinutes?: number | null;
    caloriesBurned?: number | null;
    notes?: string | null;
    workoutPlanId?: number | null;
  } = this.getEmptyForm();

  constructor(private userProgressService: UserProgressService) {}

  ngOnInit(): void {
    this.loadProgress();
  }

  private getEmptyForm() {
    return {
      // default: تاريخ النهاردة
      date: new Date().toISOString().substring(0, 10),
      weightKg: null,
      bodyFatPercent: null,
      durationMinutes: null,
      caloriesBurned: null,
      notes: '',
      workoutPlanId: null,
    };
  }

  loadProgress(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userProgressService.getAll().subscribe({
      next: (items) => {
        // ترتيب تنازلي بالتاريخ (اختياري)
        this.progressList = items.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load progress records.';
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    if (!this.formModel.date) return;

    this.isSaving = true;
    this.errorMessage = '';

    // تجهيز DTO
    const dtoBase: UserProgressCreateDto = {
      date: this.formModel.date,
      weightKg: this.formModel.weightKg,
      bodyFatPercent: this.formModel.bodyFatPercent,
      durationMinutes: this.formModel.durationMinutes,
      caloriesBurned: this.formModel.caloriesBurned,
      notes: this.formModel.notes,
      workoutPlanId: this.formModel.workoutPlanId,
    };

    if (!this.isEditing) {
      // Create
      this.userProgressService.create(dtoBase).subscribe({
        next: () => {
          this.isSaving = false;
          this.formModel = this.getEmptyForm();
          this.loadProgress();
        },
        error: (err) => {
          console.error(err);
          this.isSaving = false;
          this.errorMessage = 'Failed to save progress.';
        },
      });
    } else if (this.editingId !== null) {
      // Update
      const dtoUpdate: UserProgressUpdateDto = dtoBase;

      this.userProgressService.update(this.editingId, dtoUpdate).subscribe({
        next: () => {
          this.isSaving = false;
          this.isEditing = false;
          this.editingId = null;
          this.formModel = this.getEmptyForm();
          this.loadProgress();
        },
        error: (err) => {
          console.error(err);
          this.isSaving = false;
          this.errorMessage = 'Failed to update progress.';
        },
      });
    }
  }

  onEdit(item: UserProgressDto): void {
    this.isEditing = true;
    this.editingId = item.id;

    this.formModel = {
      date: item.date.substring(0, 10), // "yyyy-MM-dd"
      weightKg: item.weightKg ?? null,
      bodyFatPercent: item.bodyFatPercent ?? null,
      durationMinutes: item.durationMinutes ?? null,
      caloriesBurned: item.caloriesBurned ?? null,
      notes: item.notes ?? '',
      workoutPlanId: item.workoutPlanId ?? null,
    };
  }

  onCancelEdit(): void {
    this.isEditing = false;
    this.editingId = null;
    this.formModel = this.getEmptyForm();
    this.errorMessage = '';
  }

  onDelete(item: UserProgressDto): void {
    const confirmDelete = confirm(
      'Are you sure you want to delete this progress record?'
    );
    if (!confirmDelete) return;

    this.userProgressService.delete(item.id).subscribe({
      next: () => {
        this.loadProgress();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to delete progress record.';
      },
    });
  }
}
