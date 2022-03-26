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

/**
 * TableAction class
 * 
 * Stores the name and associated icon for any action passed into the emr-table.
 */
export class TableAction {
  name: string;
  icon: string; // Icon is used as the identifier for the mat-icon tag
  altName: string // the name of the alternative action
  altIcon: string; // used as the identifier for the mat-icon that can be switched to
  isAlt: boolean;

  constructor(name?: string, icon?: string, altName?: string, altIcon?: string, isAlt?: boolean) {
    this.name = name ? name : "";
    this.altName = altName ? altName : "";
    this.icon = icon ? icon : "error";
    this.altIcon = altIcon ? altIcon : "error";
    this.isAlt = isAlt != null ? isAlt : false;
  }
}