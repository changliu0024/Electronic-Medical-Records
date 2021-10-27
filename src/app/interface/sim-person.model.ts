// A person who shows up in a patient's medical information, only by name.
// E.g. a patient's interdisciplinary team, a provider order signature, etc.

export interface SimPerson {
  title: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  status: string | null;
  deleted: boolean;
}