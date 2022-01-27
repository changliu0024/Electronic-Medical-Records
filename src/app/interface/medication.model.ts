/**
 * Medication class
 * 
 * Class used to represent a medication.
 */

export class Medication {
  private _id: string;
  private _name: string;
  private _route: string; // method of intake

  constructor(id?: string, name?: string, route?: string) {
    this._id = id ? id : "";
    this._name = name ? name : "";
    this._route = route ? route : "";
  }

  public get id(): string {
    return this._id;
  }

  public get name(): string {
    return this._name;
  }

  public get route(): string {
    return this._route;
  }
  
  public set id(newId: string) {
    this._id = newId;
  }

  public set name(newName: string) {
    this._name = newName;
  }

  public set route(newRoute: string) {
    this._route = newRoute;
  }


}