import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  RouterStateSnapshot,
  UrlTree,
  Router,
  CanActivateChild,
} from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { PATH_LOGIN } from 'src/app/login/login.global';
import { selectIsLoggedIn } from 'src/app/state/auth/auth.selector';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate, CanActivateChild {
  loggedIn$: Observable<boolean | null>;

  constructor(private store: Store, public router: Router) {
    this.loggedIn$ = this.store.select(selectIsLoggedIn);
  }

  /**
   * Returns the loggedIn$ Observable from the auth Store in order to wait for the Store
   * to get the current logged in/out state. If the user is logged in, the '/patients'
   * route can be accessed. If the user is logged in, they are redirected to the '/login'
   * route. They are also unable to access any routes guarded by AuthGuard, and they
   * will continue to be redirected to '/login' so long as they are logged out.
   *
   * @param next
   * @param state
   * @returns The loggedIn$ Observable from the auth Store.
   */
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.getIsLoggedIn();
  }

  /**
   * Returns the loggedIn Observable from the auth store in order to wait for the Store
   * to get the current logged in/out state. If the user is logged in, the '/patients'
   * route can be accessed. If the user is logged in, they are redirected to the '/login'
   * route. They are also unable to access any routes guarded by AuthGuard, and they
   * will continue to be redirected to '/login' so long as they are logged out.
   *
   * @param next
   * @param state
   * @returns The loggedIn Observable from the auth Store.
   */
  canActivateChild(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.getIsLoggedIn();
  }

  private getIsLoggedIn(): Observable<boolean> {
    return this.loggedIn$.pipe(
      filter((isLoggedIn: boolean | null) => isLoggedIn !== null),
      map((isLoggedIn) => {
        if (!isLoggedIn) {
          this.router.navigateByUrl(PATH_LOGIN);
          return false;
        } else {
          return true;
        }
      })
    );
  }
}
