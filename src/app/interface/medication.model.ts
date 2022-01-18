export class Medication {
  id: string;
  name: string;
  dosage: string;
  route: string;

  constructor(id?: string, name?: string, dosage?: string, route?: string) {
    this.id = id ? id : "";
    this.name = name ? name : "";
    this.dosage = dosage ? dosage : "";
    this.route = route ? route : "";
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

  getRoute(): string {
    return this.route;
  }
}