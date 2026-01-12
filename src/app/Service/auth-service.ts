import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Userservice } from './user-service/userservice';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(
    private http: HttpClient,
    private __UserService: Userservice,
    private _Router: Router
  ) {}

  userId!: string;
  email!: string;
  role!: string;

  // ===== Token storage =====
  storeTokens(token: string, refreshToken: string) {
    console.log('🔄 Token updated:', token.substring(0, 20), '...');
    localStorage.setItem('token', token);
    localStorage.setItem('refreshToken', refreshToken);
    this.decodeAndSet(token);
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
    this.decodeAndSet(token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  loadUserFromToken() {
    const token = this.getToken();
    if (token) this.decodeAndSet(token);
  }

  clear() {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    this.userId = this.email = this.role = '';
  }

  // ===== Decode =====
  private decodeAndSet(token: string) {
    try {
      const d: any = jwtDecode(token);

      const nameIdUri =
        'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier';
      const emailUri =
        'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress';
      const roleUri =
        'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

      this.userId = d.nameid || d.sub || d[nameIdUri] || null;
      this.email = d.unique_name || d[emailUri] || null;
      this.role = d.role || d[roleUri] || null;
    } catch {
      this.clear();
    }
  }

  // ===== Refresh =====
  refresh() {
    return this.http.post<any>(
      'https://localhost:7179/api/Account/refresh-token',
      {
        token: this.getToken(),
        refreshToken: this.getRefreshToken(),
      }
    );
  }

  // ===== Session =====
  loggedin() {
    return !!this.getToken();
  }

  logout() {
    this.__UserService.logout().subscribe({
      next: () => this.clear(),
      error: () => this.clear(),
    });
    this._Router.navigateByUrl('/login'); // اختياري
  }
}
