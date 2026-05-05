import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ShareService } from '../Services/share.service';
import { Subscription } from 'rxjs';

export const signinGuard: CanActivateFn = (route, state) => {
  let _Router = inject(Router);
  let _Share = inject(ShareService);
  let CanSignin = false;
  let subscription1: Subscription = new Subscription();
  subscription1 = _Share.CanSignin.subscribe((section) => { CanSignin = section; });
  if (CanSignin)
    return true;
  else {
    _Router.navigate(['/NotFound']);
    return false;
  }
};
