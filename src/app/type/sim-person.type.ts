/**
 * SimPerson interface
 * 
 * A person who shows up in a patient's medical information, only by name.
 * e.g. a patient's interdisciplinary team, a provider order signature, etc.
 */

export interface SimPerson {
  title: string;
  name: string;
  status: string | null;
}