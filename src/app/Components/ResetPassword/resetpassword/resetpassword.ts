import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Userservice } from '../../../Service/user-service/userservice';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { ResetpasswordDTO } from '../../../models/resetpassword-dto';
import { ForgetPasswordDTO } from '../../../models/forget-password-dto';

@Component({
  selector: 'app-resetpassword',
  imports: [ReactiveFormsModule],
  templateUrl: './resetpassword.html',
  styleUrl: './resetpassword.css',
})
export class Resetpassword {
  formresetpassword: FormGroup;

  constructor(private _Userservice: Userservice, private _Router: Router) {
    this.formresetpassword = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
    });
  }
  resetpassword() {
    const RP: ForgetPasswordDTO = {
      email: this.formresetpassword.get('email')?.value,
      clienturi: 'http://localhost:4200/resetpasswordactually',
    };

    this._Userservice.SendEmailResetPassword(RP).subscribe({
      next: (data) => {
        console.log(data);
        Swal.fire({
          title: `Reset password email sent to ${
            this.formresetpassword.get('email')?.value
          }  Check your inbox`,
          timer: 3000,
          showConfirmButton: false,
          icon: 'success',
        }).then(() => {
          this._Router.navigateByUrl('/home');
        });
      },
      error: (err) => {
        console.log(err);
        Swal.fire({
          title: 'Reset password email not sent',
          text: 'Please enter a valid email',
          timer: 1500,
          icon: 'error',
          showConfirmButton: false,
        });
      },
    });
  }
}
