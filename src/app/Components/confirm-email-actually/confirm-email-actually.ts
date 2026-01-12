import { Component, OnInit } from '@angular/core';
import { Userservice } from '../../Service/user-service/userservice';
import { ActivatedRoute, Router } from '@angular/router';
import { EmailConfirmDTO } from '../../models/email-confirm-dto';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-confirm-email-actually',
  imports: [],
  templateUrl: './confirm-email-actually.html',
  styleUrl: './confirm-email-actually.css',
})
export class ConfirmEmailActually implements OnInit {
  _EmailConfirmDTO!: EmailConfirmDTO;
  token: string = '';
  email: string = '';
  constructor(
    private _Userservice: Userservice,
    private _Router: Router,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.token = params['token'];
      this.email = params['email'];
      console.log('Token:', this.token);
      console.log('Email:', this.email);
    });

    const CA: EmailConfirmDTO = {
      email: this.email,
      token: this.token,
    };
    this._Userservice.ConfirmEmailActually(CA).subscribe({
      next: (data) => {
        console.log(data);
        Swal.fire({
          title: 'Email Verified',
          timer: 1500,
          showConfirmButton: false,
          icon: 'success',
        }).then(() => {
          this._Router.navigateByUrl('/myprofile');
        });
      },
      error: (err) => {
        console.log(err);
        Swal.fire({
          title: 'Sorry No Verify For This Email',
          timer: 1500,
          icon: 'error',
          showConfirmButton: false,
        });
      },
    });
  }
}
