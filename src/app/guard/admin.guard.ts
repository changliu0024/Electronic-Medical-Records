import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { patientsPath } from '../global';
import { UserService } from '../services/user.service';
import { User } from '../type/user.type';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {

  currentUser$: Observable<User>;

  constructor(
    public userService: UserService,
    public router: Router
  ) { 
    this.currentUser$ = userService.currentUser$;
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    return this.currentUser$.pipe(
      take(1),
      map((user: User) => {
        console.log(user)
        if(user.isAdmin) {
          return true;
        }
        else {
          this.router.navigateByUrl(patientsPath);
          return false;
        }
      }),
    )
  }

  checkIsAdmin() {
    if (this.userService.getCurrentUserRole().toLocaleLowerCase() == "admin") {
      return true;
    }

    // Redirect to the Patient Dashboard page
    return this.router.parseUrl(patientsPath);
  }
}
