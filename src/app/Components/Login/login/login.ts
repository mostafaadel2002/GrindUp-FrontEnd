import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Userservice } from '../../../Service/user-service/userservice';
import { Logindto } from '../../../models/logindto';
import { AuthService } from '../../../Service/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  formlogin: FormGroup;
  log!: Logindto;
  returnUrl!: string;
  constructor(
    private _Userservice: Userservice,
    private _Router: Router,
    private _AuthService: AuthService,
    private _ActivatedRoute: ActivatedRoute
  ) {
    this.formlogin = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
    });
  }
  ngOnInit(): void {
    this._ActivatedRoute.queryParams.subscribe((params) => {
      this.returnUrl = params['returnUrl'] || '/home';
    });
  }

  login() {
    this._Userservice.Loginuser(this.formlogin.value).subscribe({
      next: (data: any) => {
        this.log = data;
        this._AuthService.storeTokens(data.token, data.refreshToken);
        this._Router.navigateByUrl(this.returnUrl ?? '/home');
      },
      error: (err) => {
        console.log('invalid data');
      },
    });
  }
}
