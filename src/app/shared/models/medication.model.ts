/**
 * Holds information about a medication.
 */

export class Medication {
  /**
   * The medication's unique identifier.
   */
  id: string;

  /**
   * The medication's name.
   */
  name: string;

  /**
   * The different ways the medication can be administered.
   * e.g. oral, IV, etc.
   */
  routes: string[];

  constructor(id?: string, name?: string, routes?: string[]) {
    this.id = id ? id : '';
    this.name = name ? name : '';
    this.routes = routes ? routes : [];
  }

  /**
   * @returns The medication's ID.
   */
  getId(): string {
    return this.id;
  }

  /**
   * @returns The medication's name.
   */
  getName(): string {
    return this.name;
  }

  /**
   * @returns The medications routes as a list.
   */
  getRoutes(): string[] {
    return this.routes;
  }

  /**
   * @returns The medication's routes as a string, with the routes separated by commas.
   */
  getRoutesAsCSV(): string {
    return this.routes.join(', ');
  }
}
