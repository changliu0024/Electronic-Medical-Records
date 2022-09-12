import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { AuthService } from './services/auth.service';
import { User } from './models/user.model';

/**
 * Component that provides the basic properties needed for pages.
 */
@Component({
  selector: 'app-page',
  template: ``,
  styles: [],
})
export class PageComponent implements OnInit, OnDestroy {
  // Loading indicator values

  /**
   * Flag to indicate whether the page is loading or not.
   */
  isLoading = false;

  currentUser: User = new User();
  currentUserSub: Subscription;

  /**
   * Sets isLoading to true, indicating that the progress spinner
   * should appear. Subclasses should ensure that they are not
   * rendered until isLoading is set to false (in the subclass),
   * which tells the progress spinner to disappear.
   *
   * @param authService The service used to retrieve user data.
   */
  constructor(public authService: AuthService) {
    this.startLoading();
    this.currentUserSub = authService.currentUser$.subscribe((user: User) => {
      this.currentUser = user;
    });
  }

  ngOnInit(): void {}

  ngOnDestroy() {
    this.currentUserSub.unsubscribe();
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
    return this.authService.isCurrentUserAdmin;
  }
}
