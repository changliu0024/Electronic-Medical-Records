import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  RouterStateSnapshot,
  UrlTree,
  Router,
} from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { PATH_PATIENTS } from 'src/app/patients/patients.global';
import { selectIsLoggedIn } from 'src/app/state/auth/auth.selector';

@Injectable({
  providedIn: 'root',
})
export class LoginGuard implements CanActivate {
  constructor(private store: Store, public router: Router) {}

  /**
   * Returns the loggedIn$ Observable from the auth Store in order to wait for the Store
   * to get the current logged in/out state. If the user is not logged in, the '/login'
   * route can be accessed. If the user is logged in, they are redirected to the '/patients'
   * route. They are also unable to access the '/login' route, and will continue to be redirected
   * to '/patients' so long as they are logged in.
   *
   * @param route
   * @param state
   * @returns The loggedIn$ Observable from the auth Store.
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.getIsLoggedIn();
  }

  private getIsLoggedIn(): Observable<boolean> {
    return this.store.select(selectIsLoggedIn).pipe(
      filter((isLoggedIn: boolean | null) => isLoggedIn !== null),
      map((isLoggedIn) => {
        if (isLoggedIn) {
          this.router.navigate([PATH_PATIENTS]);
          return false;
        } else {
          return true;
        }
      })
    );
  }
}
