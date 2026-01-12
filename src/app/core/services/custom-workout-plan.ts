// src/app/core/services/custom-workout-plan.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CustomPlanExerciseCreateDto {
  exerciseId: number;
  order: number;
  sets?: number | null;
  reps?: number | null;
}

export interface CustomPlanCreateDto {
  name: string;
  description?: string | null;
  level: string;
  goal: string;
  durationWeeks: number;
  exercises: CustomPlanExerciseCreateDto[];
}

export interface CustomPlanDto {
  id: number;
  name: string;
  description: string | null;
  level: string | null;
  goal: string | null;
  durationWeeks: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class CustomWorkoutPlanService {
  private baseUrl = 'https://localhost:7179/api/workoutplans';

  constructor(private http: HttpClient) {}

  //  POST /api/workoutplans/my
  createMyPlan(dto: CustomPlanCreateDto): Observable<CustomPlanDto> {
    return this.http.post<CustomPlanDto>(`${this.baseUrl}/my`, dto);
  }

  //  GET /api/workoutplans/my
  getMyPlans(): Observable<CustomPlanDto[]> {
    return this.http.get<CustomPlanDto[]>(`${this.baseUrl}/my`);
  }

  //  PUT /api/workoutplans/my/{id}
  updateMyPlan(id: number, dto: CustomPlanCreateDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/my/${id}`, dto);
  }

  //  DELETE /api/workoutplans/my/{id}
  deleteMyPlan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/my/${id}`);
  }
}
