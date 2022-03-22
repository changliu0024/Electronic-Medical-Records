/**
 * Medication class
 * 
 * Class used to represent a medication.
 */

export class Medication {
  id: string;
  name: string;
  routes: string[];  // methods of intake

  constructor(id?: string, name?: string, routes?: string[]) {
    this.id = id ? id : "";
    this.name = name ? name : "";
    this.routes = routes ? routes : [];
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getRoutes(): string[] {
    return this.routes
  }

  getRoutesAsCSV(): string {
    return this.routes.join(', ')
  }
}