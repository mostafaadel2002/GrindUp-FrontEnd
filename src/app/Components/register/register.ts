import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Userservice } from '../../Service/user-service/userservice';
import { Registerdto } from '../../models/registerdto';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  formRegister: FormGroup;
  loog!: Registerdto;

  constructor(private _Userservice: Userservice, private _Router: Router) {
    this.formRegister = new FormGroup({
      // === Personal info ===
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      userName: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.minLength(5),
      ]),
      phoneNumber: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
      ]),

      // === Passwords ===
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
      ]),
      confirmPassword: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
      ]),

      // === Fitness info (جديدة) ===
      gender: new FormControl<string | null>(null),
      dateOfBirth: new FormControl<string | null>(null),
      heightCm: new FormControl<number | null>(null),
      weightKg: new FormControl<number | null>(null),
      goalWeightKg: new FormControl<number | null>(null),
      activityLevel: new FormControl<string | null>(null),
      fitnessGoal: new FormControl<string | null>(null),
    });
  }

  Register() {
    if (this.formRegister.invalid) {
      this.formRegister.markAllAsTouched();
      return;
    }

    if (
      this.formRegister.get('password')?.value !==
      this.formRegister.get('confirmPassword')?.value
    ) {
      Swal.fire({
        title: 'Passwords do not match',
        icon: 'error',
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    const payload: Registerdto = this.formRegister.value;

    this._Userservice.RegisterUseradd(payload).subscribe({
      next: (data: any) => {
        this.loog = data;
        localStorage.setItem('token', data.token);
        localStorage.setItem('refreshToken', data.refreshToken);

        Swal.fire({
          title: 'Adding a profile picture is recommended please.',
          text: 'For the best experience, we recommend adding a profile picture and verifying your email.',
          timer: 5000,
          showConfirmButton: true,
          icon: 'success',
        });

        this._Router.navigateByUrl('/myprofile');
      },
      error: (err) => {
        console.log(err);
        Swal.fire({
          title: 'Registration failed',
          text: 'Please check your data and try again.',
          icon: 'error',
        });
      },
    });
  }
}
