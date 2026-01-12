import { Component, OnInit } from '@angular/core';
import { Userservice } from '../../../Service/user-service/userservice';
import { UserDto } from '../../../models/user-dto';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { EmailemailsendDTO } from '../../../models/emailemailsend-dto';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UpdateProfileDto } from '../../../models/update-profile-dto';

@Component({
  selector: 'app-myprofile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './myprofile.html',
  styleUrl: './myprofile.css',
})
export class Myprofile implements OnInit {
  selectedFile: File | null = null;
  Emaill!: string;
  userdataa!: UserDto;

  isEditing = false;

  editModel: UpdateProfileDto = {
    name: '',
    userName: '',
    phoneNumber: '',
    gender: null,
    dateOfBirth: null,
    activityLevel: null,
    fitnessGoal: null,
    heightCm: null,
    weightKg: null,
    goalWeightKg: null,
  };

  constructor(
    private _Userservice: Userservice,
    private _Router: Router,
    private _HttpClient: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    this._Userservice.getuserdataall().subscribe({
      next: (data: UserDto) => {
        this.userdataa = data;
        this.Emaill = this.userdataa.email;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  removemainphototouser() {
    this._HttpClient
      .delete('https://localhost:7179/api/Account/removeuser-photo', {
        responseType: 'text',
      })
      .subscribe({
        next: (data) => {
          console.log(data);
          Swal.fire({
            title: 'Photo Removed',
            text: 'Photo Removed successfully',
            timer: 1000,
            icon: 'success',
          }).then(() => {
            this.loadProfile();
          });
        },
        error: (err) => {
          console.log(err);
          Swal.fire({
            title: 'Error',
            icon: 'error',
            timer: 1000,
          });
        },
      });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadPhoto() {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this._HttpClient
      .post<any>('https://localhost:7179/api/Account/add-photo', formData)
      .subscribe({
        next: (photo) => {
          console.log('Photo uploaded:', photo);
          Swal.fire({
            title: 'Photo Uploaded',
            text: 'Photo Added successfully',
            timer: 1000,
            icon: 'success',
          }).then(() => {
            this.loadProfile();
          });
        },
        error: (err) => {
          console.log(err);
          Swal.fire({
            title: 'Error',
            icon: 'error',
            timer: 1000,
          });
        },
      });
  }

  // ================== Verify Email ==================

  SendverifyEmail() {
    const VEmail: EmailemailsendDTO = {
      email: this.Emaill,
      clienturi: 'http://localhost:4200/confirmemailactually',
    };
    this._Userservice.VerifyEmailsend(VEmail).subscribe({
      next: (data) => {
        console.log(data);
        Swal.fire({
          title: `Verification Email Sent to ${this.Emaill} Check your inbox`,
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
          title: 'Email is already verified',
          timer: 1500,
          icon: 'error',
          showConfirmButton: false,
        });
      },
    });
  }

  // ================== Edit Profile ==================

  startEdit() {
    if (!this.userdataa) return;

    this.isEditing = true;

    this.editModel = {
      name: this.userdataa.name,
      userName: this.userdataa.userName,
      phoneNumber: this.userdataa.phoneNumber,

      gender: this.userdataa.gender ?? null,
      dateOfBirth: this.userdataa.dateOfBirth
        ? this.userdataa.dateOfBirth.substring(0, 10) // "yyyy-MM-dd"
        : null,
      activityLevel: this.userdataa.activityLevel ?? null,
      fitnessGoal: this.userdataa.fitnessGoal ?? null,
      heightCm: this.userdataa.heightCm ?? null,
      weightKg: this.userdataa.weightKg ?? null,
      goalWeightKg: this.userdataa.goalWeightKg ?? null,
    };
  }

  cancelEdit() {
    this.isEditing = false;
  }

  saveProfile() {
    if (!this.editModel.name || !this.editModel.userName) {
      Swal.fire({
        title: 'Name and Username are required',
        icon: 'warning',
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    this._Userservice.updateProfile(this.editModel).subscribe({
      next: () => {
        Swal.fire({
          title: 'Profile updated',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          this.isEditing = false;
          this.loadProfile();
        });
      },
      error: (err) => {
        console.log(err);
        Swal.fire({
          title: 'Failed to update profile',
          icon: 'error',
          timer: 1500,
          showConfirmButton: false,
        });
      },
    });
  }

  // ================== Delete Account ==================

  deleteAccount() {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete your account.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
    }).then((result) => {
      if (!result.isConfirmed) return;

      this._Userservice.deleteAccount().subscribe({
        next: () => {
          Swal.fire({
            title: 'Account deleted',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
          }).then(() => {
            // امسح التوكن من localStorage لو موجود
            localStorage.removeItem('token');
            this._Router.navigateByUrl('/login');
          });
        },
        error: (err) => {
          console.log(err);
          Swal.fire({
            title: 'Failed to delete account',
            icon: 'error',
            timer: 1500,
            showConfirmButton: false,
          });
        },
      });
    });
  }
}
