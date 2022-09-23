import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  RouterStateSnapshot,
  UrlTree,
  Router,
  CanActivateChild,
} from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { PATH_LOGIN } from 'src/app/login/login.global';
import { AuthService } from 'src/app/shared/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate, CanActivateChild {
  loggedIn$: Observable<boolean>;

  constructor(public authService: AuthService, public router: Router) {
    this.loggedIn$ = authService.loggedIn$;
  }

  /**
   * Returns the loggedIn$ Observable from AuthService in order to wait for the AuthService
   * to emit the current logged in/out state. If the user is logged in, the '/patients'
   * route can be accessed. If the user is logged in, they are redirected to the '/login'
   * route. They are also unable to access any routes guarded by AuthGuard, and they
   * will continue to be redirected to '/login' so long as they are logged out.
   *
   * @param next
   * @param state
   * @returns The loggedIn$ Observable from AuthService.
   */
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.loggedIn$.pipe(
      take(1),
      map((auth) => {
        const authenticated = !!auth;
        if (!authenticated) {
          this.router.navigateByUrl(PATH_LOGIN);
          return false;
        } else {
          return true;
        }
      })
    );
  }

  /**
   * Returns the loggedIn Observable from AuthService in order to wait for the AuthService
   * to emit the current logged in/out state. If the user is logged in, the '/patients'
   * route can be accessed. If the user is logged in, they are redirected to the '/login'
   * route. They are also unable to access any routes guarded by AuthGuard, and they
   * will continue to be redirected to '/login' so long as they are logged out.
   *
   * @param next
   * @param state
   * @returns The loggedIn Observable from AuthService.
   */
  canActivateChild(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.loggedIn$.pipe(
      take(1),
      map((auth) => {
        const authenticated = !!auth;
        if (!authenticated) {
          this.router.navigateByUrl(PATH_LOGIN);
          return false;
        } else {
          return true;
        }
      })
    );
  }
}
