export class Medication {
  id: string;
  name: string;
  dosage: string;
  intake: string;

  constructor(id?: string, name?: string, dosage?: string, intake?: string) {
    this.id = id ? id : "";
    this.name = name ? name : "";
    this.dosage = dosage ? dosage : "";
    this.intake = intake ? intake : "";
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getDosage(): string {
    return this.dosage;
  }

  getIntake(): string {
    return this.intake;
  }
}