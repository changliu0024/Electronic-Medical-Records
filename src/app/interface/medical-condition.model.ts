// A medical condition, such as an active medical problem or allergy.

export interface MedicalCondition {
  name: string;
  altName: string | null;
  deleted: boolean;
}