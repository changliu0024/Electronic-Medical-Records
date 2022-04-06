/**
 * tab.component.ts
 * 
 * The purpose of this class is to provide base methods for updating a patient's
 * information from a tab.
 * 
 * The parent component is assumed to be the PatientDashboard component of this project.
 */

import { Component, OnInit } from '@angular/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { UserService } from '../services/user.service';
 
@Component({
  selector: 'app-base',
  template: `
    <p>
      page works!
    </p>
  `,
  styles: [
  ]
})
export class PageComponent implements OnInit {
  // Loading indicator values
  isLoading = false;
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
 
  constructor(public userService: UserService) { }
 
  /**
   * ngOnInit
   * 
   * Sets isLoading to true, indicating that the progress spinner 
   * should appear. Subclasses should ensure that they are not
   * rendered until isLoading is set to false (in the subclass), 
   * which tells the progress spinner to disappear.
   */
  ngOnInit(): void {
    this.isLoading = true;
  }

  startLoading(): void {
    this.isLoading = true;
  }

  stopLoading(): void {
    this.isLoading = false;
  }

  get isAdmin(): boolean {
    return this.userService.getCurrentUserRole() == "admin";
  }

}
 