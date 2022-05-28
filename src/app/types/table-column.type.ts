/**
 * Holds information about columns passed to the emr-table component.
 * Source: https://medium.com/@danilrabizo/reusable-angular-material-table-ac0b02162293
 */
export class TableColumn {
  /**
   * The name of the column.
   */
  name: string;

  /**
   * The name of the key of the actual data in the column.
   */
  dataKey: string;

  /**
   * Function that is used in the emr-table component to determine how to render
   * data in the column. The function enables more data to be passed to the column,
   * which can be used to change the text color, strikethrough the text, etc.
   * See the emr-table template for more information on how this is used.
   */
  cell: Function;

  /**
   * Indicates whether the column can be sorted or not.
   */
  isSortable?: boolean;


  constructor(name: string, dataKey: string, cell: Function, isSortable?: boolean) {
    this.name = name;
    this.dataKey = dataKey;
    this.cell = cell;
    this.isSortable = isSortable;
  }
}