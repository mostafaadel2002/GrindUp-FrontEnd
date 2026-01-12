// src/app/core/services/custom-workout-plan.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CustomWorkoutPlanDto {
  id: number;
  name: string;
  description?: string | null;
  level?: string | null;
  goal?: string | null;
  durationWeeks?: number | null;
}

export interface CustomWorkoutPlanUpdateDto {
  name: string;
  description?: string | null;
  level?: string | null;
  goal?: string | null;
  durationWeeks?: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class CustomWorkoutPlannnnService {
  private baseUrl = 'https://localhost:7179/api/workoutplans';

  constructor(private http: HttpClient) {}

  // GET: api/workoutplans/my
  getMyPlans(): Observable<CustomWorkoutPlanDto[]> {
    return this.http.get<CustomWorkoutPlanDto[]>(`${this.baseUrl}/my`);
  }

  // POST: api/workoutplans/my
  createMyPlan(dto: any): Observable<CustomWorkoutPlanDto> {
    return this.http.post<CustomWorkoutPlanDto>(`${this.baseUrl}/my`, dto);
  }

  // PUT: api/workoutplans/my/{id}
  updateMyPlan(id: number, dto: CustomWorkoutPlanUpdateDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/my/${id}`, dto);
  }

  // DELETE: api/workoutplans/my/{id}
  deleteMyPlan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/my/${id}`);
  }
}
