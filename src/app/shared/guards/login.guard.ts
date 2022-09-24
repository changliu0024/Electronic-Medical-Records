import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  RouterStateSnapshot,
  UrlTree,
  Router,
} from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { PATH_PATIENTS } from 'src/app/patients/patients.global';
import { AuthService } from 'src/app/shared/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class LoginGuard implements CanActivate {
  loggedIn$: Observable<boolean>;

  constructor(public authService: AuthService, public router: Router) {
    this.loggedIn$ = authService.loggedIn$;
  }

  /**
   * Returns the loggedIn$ Observable from AuthService in order to wait for the AuthService
   * to emit the current logged in/out state. If the user is not logged in, the '/login'
   * route can be accessed. If the user is logged in, they are redirected to the '/patients'
   * route. They are also unable to access the '/login' route, and will continue to be redirected
   * to '/patients' so long as they are logged in.
   *
   * @param route
   * @param state
   * @returns The loggedIn$ Observable from AuthService.
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const url: string = state.url;

    return this.loggedIn$.pipe(
      take(1),
      map((auth) => {
        const authenticated = !!auth;
        if (authenticated) {
          this.router.navigateByUrl(PATH_PATIENTS);
          return false;
        } else {
          return true;
        }
      })
    );
  }
}
