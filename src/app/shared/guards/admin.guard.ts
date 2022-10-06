import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { User } from '../models/user.model';
import { Store } from '@ngrx/store';
import { selectUser } from 'src/app/state/auth/auth.selector';
import { PATH_PATIENTS } from 'src/app/patients/patients.global';

@Injectable({
  providedIn: 'root',
})
export class AdminGuard implements CanActivate, CanActivateChild {
  currentUser$: Observable<User | null>;

  constructor(private store: Store, public router: Router) {
    this.currentUser$ = this.store.select(selectUser);
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.getUser();
  }

  canActivateChild(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.getUser();
  }

  private getUser() {
    return this.currentUser$.pipe(
      filter((user) => user !== null),
      map((user) => {
        if (user?.isAdmin) {
          return true;
        } else {
          this.router.navigateByUrl(PATH_PATIENTS);
          return false;
        }
      })
    );
  }
}
