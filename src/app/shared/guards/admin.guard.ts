import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { PATH_PATIENTS } from '../../global';
import { AuthService } from '../services/auth.service';
import { User } from '../../types/user.type';

@Injectable({
  providedIn: 'root',
})
export class AdminGuard implements CanActivate {
  currentUser$: Observable<User>;

  constructor(public authService: AuthService, public router: Router) {
    this.currentUser$ = authService.currentUser$;
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.currentUser$.pipe(
      take(1),
      map((user: User) => {
        if (user.isAdmin) {
          return true;
        } else {
          this.router.navigateByUrl(PATH_PATIENTS);
          return false;
        }
      })
    );
  }
}
