import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  UserSettingsService,
  UserSettingsDto,
  UserSettingsUpdateDto,
} from '../core/services/user-settings';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.css'],
})
export class SettingsComponent implements OnInit {
  // الموديل البسيط
  model: UserSettingsUpdateDto = {
    showAdvancedExercises: false,
  };

  isLoading = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  constructor(private userSettingsService: UserSettingsService) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.userSettingsService.getMySettings().subscribe({
      next: (settings: UserSettingsDto) => {
        this.model = {
          showAdvancedExercises: settings.showAdvancedExercises,
        };
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load settings.';
        this.isLoading = false;
      },
    });
  }

  onSave(): void {
    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.userSettingsService.updateMySettings(this.model).subscribe({
      next: (updated) => {
        this.model = {
          showAdvancedExercises: updated.showAdvancedExercises,
        };
        this.isSaving = false;
        this.successMessage = 'Settings saved successfully.';
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        this.errorMessage = 'Failed to save settings.';
      },
    });
  }

  onReset(): void {
    const ok = confirm(
      'This will remove your saved settings and go back to default. Continue?'
    );
    if (!ok) return;

    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.userSettingsService.deleteMySettings().subscribe({
      next: () => {
        // رجّع الديفولت (نفس اللي في الباك = false)
        this.model = {
          showAdvancedExercises: false,
        };
        this.isSaving = false;
        this.successMessage = 'Settings reset to default.';
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        this.errorMessage = 'Failed to reset settings.';
      },
    });
  }
}
