/**
 * Represents a medical condition, such as an active medical problem or allergy.
 */
export interface MedicalCondition {
  /**
   * The name of the condition.
   */
  name: string;

  /**
   * The alternative name for the condition. This is displayed in parentheses
   * next to the name.
   * Example: Urinary Tract Infection (UTI)
   */
  altName: string | null;
}
