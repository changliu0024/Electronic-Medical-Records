/**
 * Provides a enumerations for common actions used in the emr-table component.
 */
export enum ActionName {
  Add = "Add",
  Edit = "Edit",
  Delete = "Delete",
  Navigate = "Navigate",
}

/**
 * Used to pass data from the emr-table component to the parent component, since
 * the emr-table's EventEmitters can only emit one object at a time. 
 */
export class TableEvent {
  /**
   * The action that was clicked by the user in the emr-table row.
   * Enables the parent component to act based upon the action that
   * was clicked.
   */
  action: TableAction;

  /**
   * The data passed to the parent component. This is typically the object contained in the 
   * row that was clicked.
   */
  data: object;

  constructor(action: TableAction, data: object) {
    this.action = action;
    this.data = data;
  }
}

/**
 * Stores the name and associated icon for any action passed into the emr-table.
 */
export class TableAction {
  /**
   * The name of the action.
   */
  name: string;

  /**
   * The icon of the action. The icon is used as the identifier for the mat-icon
   * to display next to the action's name.
   */
  icon: string;

  /**
   * The action's alternative name - the name that the action changes to if the action
   * is in its alternative form. This is used primarily in the emr-table to change 
   * the "Delete" button to "Undo Delete" and vice versa.
   */
  altName: string // the name of the alternative action

  /**
   * The icon of the alternative action. The icon is used as the identifier for the mat-icon
   * to display next to the action's name.
   */
  altIcon: string; // used as the identifier for the mat-icon that can be switched to

  /**
   * Indicates whether the action is in its regular form or alternative form.
   */
  isAlt: boolean;

  constructor(name?: string, icon?: string, altName?: string, altIcon?: string, isAlt?: boolean) {
    this.name = name ? name : "";
    this.altName = altName ? altName : "";
    this.icon = icon ? icon : "error";
    this.altIcon = altIcon ? altIcon : "error";
    this.isAlt = isAlt != null ? isAlt : false;
  }
}