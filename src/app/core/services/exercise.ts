import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ExerciseDto {
  id: number;
  name: string;
  muscleGroup: string;
  description: string;
  videoUrl: string;
  isAdvanced: boolean;
}

export interface ExerciseCreateDto {
  name: string;
  muscleGroup: string;
  description: string;
  videoUrl: string;
  isAdvanced: boolean;
}

export interface ExerciseUpdateDto {
  name: string;
  muscleGroup: string;
  description: string;
  videoUrl: string;
  isAdvanced: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ExerciseService {
  private baseUrl = 'https://localhost:7179/api/exercises';

  constructor(private http: HttpClient) {}

  // ======= READ =======

  // GET: api/exercises
  getAll(): Observable<ExerciseDto[]> {
    return this.http.get<ExerciseDto[]>(this.baseUrl, {
      withCredentials: true,
    });
  }

  // GET: api/exercises/{id}
  getById(id: number): Observable<ExerciseDto> {
    return this.http.get<ExerciseDto>(`${this.baseUrl}/${id}`, {
      withCredentials: true,
    });
  }

  // ======= CREATE =======

  // POST: api/exercises
  create(ex: ExerciseCreateDto): Observable<ExerciseDto> {
    return this.http.post<ExerciseDto>(this.baseUrl, ex, {
      withCredentials: true,
    });
  }

  // ======= UPDATE =======

  // PUT: api/exercises/{id}
  update(id: number, ex: ExerciseUpdateDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, ex, {
      withCredentials: true,
    });
  }

  // ======= DELETE =======

  // DELETE: api/exercises/{id}
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      withCredentials: true,
    });
  }
}
