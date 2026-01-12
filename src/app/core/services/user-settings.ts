import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserSettingsDto {
  showAdvancedExercises: boolean;
}

export interface UserSettingsUpdateDto {
  showAdvancedExercises: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class UserSettingsService {
  private baseUrl = 'https://localhost:7179/api/usersettings';

  constructor(private http: HttpClient) {}

  // GET: api/usersettings
  getMySettings(): Observable<UserSettingsDto> {
    return this.http.get<UserSettingsDto>(this.baseUrl);
  }

  // PUT: api/usersettings
  updateMySettings(dto: UserSettingsUpdateDto): Observable<UserSettingsDto> {
    return this.http.put<UserSettingsDto>(this.baseUrl, dto);
  }

  // DELETE: api/usersettings
  deleteMySettings(): Observable<void> {
    return this.http.delete<void>(this.baseUrl);
  }
}
