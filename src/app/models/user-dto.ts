export interface UserDto {
  picture?: string;
  name: string;
  userName: string;
  email: string;
  phoneNumber: string;

  gender?: string | null; // "Male" / "Female"
  dateOfBirth?: string | null; // ISO string من الـ API (مثلاً "2025-12-07T00:00:00")

  heightCm?: number | null; // cm
  weightKg?: number | null; // current weight
  goalWeightKg?: number | null; // target

  activityLevel?: string | null; // Sedentary, Active...
  fitnessGoal?: string | null; // Lose weight, Gain muscle...
}
