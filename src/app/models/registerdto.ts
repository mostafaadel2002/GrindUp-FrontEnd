export interface Registerdto {
  userName: string;
  name: string;
  email: string;

  password: string;
  confirmPassword: string;

  phoneNumber: string;

  gender?: string; // Male / Female
  dateOfBirth?: string; // ISO date string

  heightCm?: number; // cm
  weightKg?: number; // current weight
  goalWeightKg?: number; // target weight

  activityLevel?: string; // Sedentary / Active...
  fitnessGoal?: string; // Lose fat / Build muscle
}
