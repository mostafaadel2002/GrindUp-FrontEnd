import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserProgressDto {
  id: number;
  date: string;
  weightKg?: number | null;
  bodyFatPercent?: number | null;
  durationMinutes?: number | null;
  caloriesBurned?: number | null;
  notes?: string | null;
  workoutPlanId?: number | null;
  workoutPlanName?: string | null;
}

export interface UserProgressCreateDto {
  date: string;
  weightKg?: number | null;
  bodyFatPercent?: number | null;
  durationMinutes?: number | null;
  caloriesBurned?: number | null;
  notes?: string | null;
  workoutPlanId?: number | null;
}

export interface UserProgressUpdateDto {
  date: string;
  weightKg?: number | null;
  bodyFatPercent?: number | null;
  durationMinutes?: number | null;
  caloriesBurned?: number | null;
  notes?: string | null;
  workoutPlanId?: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class UserProgressService {
  private baseUrl = 'https://localhost:7179/api/userprogress';

  constructor(private http: HttpClient) {}

  getAll(): Observable<UserProgressDto[]> {
    return this.http.get<UserProgressDto[]>(this.baseUrl);
  }

  getById(id: number): Observable<UserProgressDto> {
    return this.http.get<UserProgressDto>(`${this.baseUrl}/${id}`);
  }

  create(dto: UserProgressCreateDto): Observable<UserProgressDto> {
    return this.http.post<UserProgressDto>(this.baseUrl, dto);
  }

  update(id: number, dto: UserProgressUpdateDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
