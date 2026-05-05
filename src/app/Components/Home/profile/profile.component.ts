import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { ProfileView, User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { AuthService } from 'src/app/Services/auth.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  constructor(private _AuthService: AuthService, private _Share: ShareService) { }
    apierror: string = '';
  Userdata: User = {} as User;
  Profile:ProfileView=undefined!;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetProfile();
  }
  GetProfile() {
    this._Share.changeisloading(true);
          let senddata: SendData = { request: this.Userdata.id, token: this.Userdata.token };
          this._AuthService.GetProfile(senddata).subscribe({
            next: (response) => {
              if (response) {
                console.log(response);
                this.Profile=response;
                this._Share.changeisloading(false);
              }
            },
            error: (err: any) => {
              this._Share.changeisloading(false);
              this.apierror = err.error.message;
              if (err.error.errors) {
                this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
              }
            }
          })
  }
}