// src/app/core/services/workout-plan.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WorkoutPlanDto {
  id: number;
  name: string;
  description: string;
  level: string;
  goal?: string | null;
  durationWeeks?: number | null;
}

export interface WorkoutPlanExerciseItemDto {
  exerciseId: number;
  name: string;
  muscleGroup: string;
  isAdvanced: boolean;
  order: number;
  sets?: number | null;
  reps?: number | null;
}

export interface WorkoutPlanDetailsDto {
  id: number;
  name: string;
  description: string;
  level: string;
  goal?: string | null;
  durationWeeks?: number | null;
  exercises: WorkoutPlanExerciseItemDto[];
}

export interface WorkoutPlanCreateDto {
  name: string;
  description?: string | null;
  level?: string | null;
  goal?: string | null;
  durationWeeks?: number | null;
}

export interface WorkoutPlanUpdateDto {
  name: string;
  description?: string | null;
  level?: string | null;
  goal?: string | null;
  durationWeeks?: number | null;
}

export interface WorkoutPlanExerciseCreateDto {
  exerciseId: number;
  order: number;
  sets?: number | null;
  reps?: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class WorkoutPlanService {
  private baseUrl = 'https://localhost:7179/api/workoutplans';

  constructor(private http: HttpClient) {}

  getAll(): Observable<WorkoutPlanDto[]> {
    return this.http.get<WorkoutPlanDto[]>(this.baseUrl);
  }

  getById(id: number): Observable<WorkoutPlanDto> {
    return this.http.get<WorkoutPlanDto>(`${this.baseUrl}/${id}`);
  }

  create(dto: WorkoutPlanCreateDto): Observable<WorkoutPlanDto> {
    return this.http.post<WorkoutPlanDto>(this.baseUrl, dto);
  }

  update(id: number, dto: WorkoutPlanUpdateDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // [HttpGet("{id:int}/details")]
  getDetails(id: number): Observable<WorkoutPlanDetailsDto> {
    return this.http.get<WorkoutPlanDetailsDto>(
      `${this.baseUrl}/${id}/details`
    );
  }

  addExercisesToPlan(
    planId: number,
    items: WorkoutPlanExerciseCreateDto[]
  ): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${planId}/exercises`, items);
  }
}
