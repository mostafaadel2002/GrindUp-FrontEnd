export interface UpdateProfileDto {
  name: string;
  userName: string;
  phoneNumber?: string | null;

  gender?: string | null;
  dateOfBirth?: string | null; // "yyyy-MM-dd" من input date

  activityLevel?: string | null;
  fitnessGoal?: string | null;

  heightCm?: number | null;
  weightKg?: number | null;
  goalWeightKg?: number | null;
}
