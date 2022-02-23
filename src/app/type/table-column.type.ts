/**
 * TableColumn class
 * 
 * Source: https://medium.com/@danilrabizo/reusable-angular-material-table-ac0b02162293
 * 
 * Used to hold information about columns passed to the emr-table component.
 */

export class TableColumn {
  name: string;
  dataKey: string;
  cell: Function;
  position?: 'right' | 'left';
  isSortable?: boolean;


  constructor(name: string, dataKey: string, cell: Function, position?: 'right' | 'left', isSortable?: boolean) {
    this.name = name;
    this.dataKey = dataKey;
    this.cell = cell;
    this.position = position
    this.isSortable = isSortable;
  }
}