import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserWorkoutPlanDto {
  id: number;
  workoutPlanId: number;
  workoutPlanName: string;
  isActive: boolean;
  savedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserWorkoutPlanService {
  private baseUrl = 'https://localhost:7179/api/userworkoutplans';

  constructor(private http: HttpClient) {}

  assignPlan(workoutPlanId: number): Observable<UserWorkoutPlanDto> {
    return this.http.post<UserWorkoutPlanDto>(this.baseUrl, { workoutPlanId });
  }

  getActive(): Observable<UserWorkoutPlanDto | null> {
    return this.http.get<UserWorkoutPlanDto | null>(`${this.baseUrl}/active`);
  }

  deletePlan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
