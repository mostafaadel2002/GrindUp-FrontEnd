import { Routes } from '@angular/router';
import { Register } from './Components/register/register';
import { Login } from './Components/Login/login/login';

import { authGuaerdGuard } from './Service/user-service/auth-guaerd-guard';
import { useroradminGuard } from './Service/user-service/useroradmin-guard';
import { afterAdminCheckedGuard } from './Service/user-service/after-admin-checked-guard';
import { Myprofile } from './Components/MyProfile/myprofile/myprofile';

import { Resetpassword } from './Components/ResetPassword/resetpassword/resetpassword';
import { Resetpasswordactually } from './Components/ResetPasswordActually/resetpasswordactually/resetpasswordactually';
import { ConfirmEmailActually } from './Components/confirm-email-actually/confirm-email-actually';
import { ExercisesListComponent } from './features/exercises/exercises-list/exercises-list';
import { WorkoutPlansListComponent } from './features/workout-plans/workout-plans-list/workout-plans-list';
import { MyPlanComponent } from './features/my-plan/my-plan/my-plan';
import { UserProgressComponent } from './features/progress/progress-dashboard/progress-dashboard';
import { SettingsComponent } from './features/settings';
import { WorkoutPlanDetailsComponent } from './features/workout-plans/workout-plan-details/workout-plan-details';
import { AdminExercisesComponent } from './features/admin/admin-exercises/admin-exercises';
import { AdminPlanExercisesComponent } from './features/admin/admin-plan-exercises/admin-plan-exercises';
import { AdminWorkoutPlansComponent } from './features/admin/admin-workout-plans/admin-workout-plans';
import { Admindashboard } from './Components/Admin-Dash/admindashboard/admindashboard';
import { HomeComponent } from './Components/home/home';
import { CustomPlanBuilderComponent } from './features/workout-plans/custom-plan-builder/custom-plan-builder.component';
import { MyCustomPlansComponent } from './features/workout-plans/my-custom-plans/my-custom-plans';

export const routes: Routes = [
  { path: 'register', component: Register },
  { path: 'login', component: Login },

  { path: 'home', component: HomeComponent },

  { path: 'resetpasswordactually', component: Resetpasswordactually },
  { path: 'confirmemailactually', component: ConfirmEmailActually },

  { path: 'resetpassword', component: Resetpassword },

  { path: 'myprofile', component: Myprofile, canActivate: [authGuaerdGuard] },

  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },

  {
    path: 'exercises',
    component: ExercisesListComponent,
  },

  { path: 'workout-plans', component: WorkoutPlansListComponent },
  {
    path: 'my-plan',
    component: MyPlanComponent,
    canActivate: [authGuaerdGuard],
  },

  {
    path: 'progress',
    component: UserProgressComponent,
    canActivate: [authGuaerdGuard],
  },

  {
    path: 'settings',
    component: SettingsComponent,
    canActivate: [authGuaerdGuard],
  },

  { path: 'workout-plans/:id', component: WorkoutPlanDetailsComponent },

  {
    path: 'admin/exercises',
    component: AdminExercisesComponent,
    canActivate: [afterAdminCheckedGuard],
  },
  {
    path: 'admin/workout-plans',
    component: AdminWorkoutPlansComponent,
    canActivate: [afterAdminCheckedGuard],
  },
  {
    path: 'admin/workout-plans/:id/exercises',
    component: AdminPlanExercisesComponent,
    canActivate: [afterAdminCheckedGuard],
  },

  {
    path: 'adminnnn',
    component: Admindashboard,
    canActivate: [afterAdminCheckedGuard],
  },

  {
    path: 'custom-plans/create',
    component: CustomPlanBuilderComponent,
    canActivate: [authGuaerdGuard],
  },

  {
    path: 'my-custom-plans',
    component: MyCustomPlansComponent,
    canActivate: [authGuaerdGuard],
  },
];
