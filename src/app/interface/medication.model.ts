export class Medication {
  id: string;
  name: string;
  route: string;

  constructor(id?: string, name?: string, route?: string) {
    this.id = id ? id : "";
    this.name = name ? name : "";
    this.route = route ? route : "";
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getRoute(): string {
    return this.route;
  }
}