/**
 * A person who shows up in a patient's medical information, only by name.
 * e.g. a patient's interdisciplinary team, a provider order signature, etc.
 */

export interface SimPerson {
  /**
   * The person's medical specialization (e.g. nephrology, provider, endocrinology, etc.).
   */
  specialization: string;

  /**
   * The person's full name.
   */
  name: string;

  /**
   * The person's title (e.g. M.D.).
   */
  title: string | null;
}
