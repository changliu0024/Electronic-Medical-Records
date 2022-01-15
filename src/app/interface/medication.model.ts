export class Medication {
  id: string;
  name: string;
  desc: string;
  intake: string;

  constructor(id?: string, name?: string, desc?: string, intake?: string) {
    this.id = id ? id : "";
    this.name = name ? name : "";
    this.desc = desc ? desc : "";
    this.intake = intake ? intake : "";
  }

  getId(): string {
    return this.id
  }

  getName(): string {
    return this.name
  }

  getDescription(): string {
    return this.desc
  }

  getIntake(): string {
    return this.intake
  }
}