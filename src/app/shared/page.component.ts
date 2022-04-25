import { Component, OnInit } from '@angular/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { UserService } from '../services/user.service';
 
/**
 * Component that provides the basic properties needed for pages.
 */
@Component({
  selector: 'app-page',
  template: ``,
  styles: [
  ]
})
export class PageComponent implements OnInit {
  // Loading indicator values

  /**
   * Flag to indicate whether the page is loading or not.
   */
  isLoading = false;

  /**
   * The mode of the ProgressSpinner. Defaults to 'indeterminate'.
   */
  mode: ProgressSpinnerMode = 'indeterminate';

  /**
   * The value of the ProgressSpinner that indicates how far the page has loaded.
   * Used only with the 'determinate' mode.
   */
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
    this.startLoading();
  }

  /**
   * Sets the isLoading property to true.
   */
  startLoading(): void {
    this.isLoading = true;
  }

  /**
   * Sets the isLoading property to false.
   */
  stopLoading(): void {
    this.isLoading = false;
  }

  /**
   * @returns whether the user has the admin role or not.
   */
  get isAdmin(): boolean {
    return this.userService.getCurrentUserRole() == "admin";
  }

}
 