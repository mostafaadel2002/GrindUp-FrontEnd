import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Register } from './Components/register/register';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Userservice } from './Service/user-service/userservice';
import { CommonModule } from '@angular/common';
import { FormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { AuthService } from './Service/auth-service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    CommonModule,
    ɵInternalFormsSharedModule,
    FormsModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  constructor(
    public __UserService: Userservice,
    private _Router: Router,
    public _AuthService: AuthService
  ) {}
  ngOnInit(): void {}

  public logoutt() {
    this.__UserService.logout().subscribe({
      next: (data) => {
        localStorage.removeItem('token');
        this._Router.navigateByUrl('/home');
      },
      error: (err) => {
        console.log('errorrr');
      },
    });
  }

  /*  getprodcatid() {
    this._Router.navigate(['/mobiles', this.catidvalue]);
  } */
}
