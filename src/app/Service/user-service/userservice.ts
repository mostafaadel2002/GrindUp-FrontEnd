import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Registerdto } from '../../models/registerdto';
import { Logindto } from '../../models/logindto';
import { UserDto } from '../../models/user-dto';
import { ForgetPasswordDTO } from '../../models/forget-password-dto';
import { ResetpasswordDTOO } from '../../models/resetpassword-dtoo';
import { EmailemailsendDTO } from '../../models/emailemailsend-dto';
import { EmailConfirmDTO } from '../../models/email-confirm-dto';
import { UpdateProfileDto } from '../../models/update-profile-dto';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
  private baseUrl = 'https://localhost:7179/api/Account';

  constructor(private _HttpClient: HttpClient) {}

  RegisterUseradd(_Registerdto: Registerdto): Observable<any> {
    return this._HttpClient.post<any>(`${this.baseUrl}/Register`, _Registerdto);
  }

  Loginuser(_Logindto: Logindto): Observable<any> {
    return this._HttpClient.post<any>(`${this.baseUrl}/Login`, _Logindto);
  }

  logout(): Observable<string> {
    return this._HttpClient.get<string>(`${this.baseUrl}/Logout`);
  }

  getuserRole(): Observable<string> {
    return this._HttpClient.get<string>(`${this.baseUrl}/getuserrole`);
  }

  getuserdataall(): Observable<UserDto> {
    return this._HttpClient.get<UserDto>(
      `${this.baseUrl}/getuserdatamyprofile`
    );
  }

  // 🆕 Edit profile
  updateProfile(dto: UpdateProfileDto): Observable<void> {
    return this._HttpClient.put<void>(`${this.baseUrl}/edit-profile`, dto);
  }

  // 🆕 Delete account
  deleteAccount(): Observable<void> {
    return this._HttpClient.delete<void>(`${this.baseUrl}/delete-account`);
  }

  SendEmailResetPassword(
    _ForgetPasswordDTO: ForgetPasswordDTO
  ): Observable<any> {
    return this._HttpClient.post<any>(
      `${this.baseUrl}/send-tokenRP`,
      _ForgetPasswordDTO
    );
  }

  ResetPasswordActually(
    _ResetpasswordDTOO: ResetpasswordDTOO
  ): Observable<any> {
    return this._HttpClient.post<any>(
      `${this.baseUrl}/RestPassword`,
      _ResetpasswordDTOO
    );
  }

  VerifyEmailsend(_EmailemailsendDTO: EmailemailsendDTO): Observable<any> {
    return this._HttpClient.post<any>(
      `${this.baseUrl}/send-tokenCE`,
      _EmailemailsendDTO
    );
  }

  ConfirmEmailActually(_EmailConfirmDTO: EmailConfirmDTO): Observable<any> {
    return this._HttpClient.post<any>(
      `${this.baseUrl}/ConfirmVerifyEmail`,
      _EmailConfirmDTO
    );
  }
}
