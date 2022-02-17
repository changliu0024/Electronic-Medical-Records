/**
 * Medical Condition interface
 * 
 * Represents a medical condition, such as an active medical problem or allergy.
 */

export interface MedicalCondition {
  name: string;           // name of condition
  altName: string | null; // alternate name for condition (displayed in parentheses next to name)
}