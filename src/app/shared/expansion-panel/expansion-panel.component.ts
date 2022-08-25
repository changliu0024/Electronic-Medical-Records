/**
 * ExpansionPanel component
 *
 * Used to render generic content within an accordion panel.
 *
 * <ng-content> tag in the template enables any content to be encapsulated
 * in an expansion panel component.
 */

import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-expansion-panel',
  templateUrl: './expansion-panel.component.html',
  styleUrls: ['./expansion-panel.component.scss'],
})
export class ExpansionPanelComponent implements OnInit {
  // Title to display on the expansion panel
  @Input() title: string = '';

  constructor() {}

  ngOnInit(): void {}
}
