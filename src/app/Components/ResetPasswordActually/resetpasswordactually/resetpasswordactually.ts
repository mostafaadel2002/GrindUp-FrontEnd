import { Component, OnInit } from '@angular/core';
import { Userservice } from '../../../Service/user-service/userservice';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ResetpasswordDTOO } from '../../../models/resetpassword-dtoo';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resetpasswordactually',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './resetpasswordactually.html',
  styleUrl: './resetpasswordactually.css',
})
export class Resetpasswordactually implements OnInit {
  formresetpasswordactually!: FormGroup;
  token: string = '';
  email: string = '';

  constructor(
    private _Userservice: Userservice,
    private _Router: Router,
    private route: ActivatedRoute
  ) {
    this.formresetpasswordactually = new FormGroup({
      newPassword: new FormControl('', [Validators.required]),
      confirmnewPassword: new FormControl('', [Validators.required]),
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.token = params['token'];
      this.email = params['email'];
      console.log('Token:', this.token);
      console.log('Email:', this.email);
    });
  }
  resetpassword() {
    if (
      this.formresetpasswordactually.get('newPassword')?.value !=
      this.formresetpasswordactually.get('confirmnewPassword')?.value
    ) {
      Swal.fire({
        title: 'Passwords do not match',
        icon: 'error',
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    } else {
      const RPA: ResetpasswordDTOO = {
        email: this.email,
        token: this.token,
        newPassword: this.formresetpasswordactually.get('newPassword')?.value,
      };
      this._Userservice.ResetPasswordActually(RPA).subscribe({
        next: (data) => {
          console.log(data);
          Swal.fire({
            title: 'Password Changed',
            timer: 1500,
            showConfirmButton: false,
            icon: 'success',
          }).then(() => {
            this._Router.navigateByUrl('/login');
          });
        },
        error: (err) => {
          console.log(err);
          Swal.fire({
            title: 'Sorry, password was not changed',
            //text: 'Please enter a valid email',
            timer: 1500,
            icon: 'error',
            showConfirmButton: false,
          });
        },
      });
    }
  }
}
