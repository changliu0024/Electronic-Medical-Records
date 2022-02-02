/**
 * ActionName enumeration
 *
 * Provides a enumerations for common actions used in the emr-table
 */
export enum ActionName {
  Add = "Add",
  Edit = "Edit",
  Delete = "Delete",
  Navigate = "Navigate",
}

export class TableEvent {
  action: TableAction;
  data: object;

  constructor(action: TableAction, data: object) {
    this.action = action;
    this.data = data;
  }
}

export class TableAction {
  name: string;

  // Icon is used as the identifier for the mat-icon tag
  icon: string;

  constructor(name?: string, icon?: string) {
    this.name = name ? name : "";
    this.icon = icon ? icon : "error";
  }
}