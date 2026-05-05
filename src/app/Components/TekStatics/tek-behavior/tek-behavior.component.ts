import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { Get5BehaviorView } from 'src/app/Interface/dashboard';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TekStaticsService } from 'src/app/Services/tek-statics.service';

@Component({
  selector: 'app-tek-behavior',
  templateUrl: './tek-behavior.component.html',
  styleUrls: ['./tek-behavior.component.css']
})
export class TekBehaviorComponent {
constructor(private _Share: ShareService, private _TekStaticsService: TekStaticsService,private _HelperService:HelperService) { }
  Absent: Get5BehaviorView = undefined!;
  ClassIds: IdNumberNameView[] = [];
  WeekIds: IdNumberNameView[] = [];
  ClassId: number = 0;
  WeekId: number = 0;
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  apierror: string = '';
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
    this.GetWeeks();
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetClasses(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ClassIds = response;
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
   GetWeeks() {
    this._Share.changeisloading(true);
    let SendData = { request: 13, token: this.Userdata.token } as SendData;
    this._HelperService.GetWeeks(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.WeekIds = response;
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetAbssent() {
    if(this.ClassId==0 || this.WeekId==0){
      this.apierror = 'من فضلك اختر الفصل و الاسبوع';
      return;
    }
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        month: this.WeekId,
        classId: this.ClassId,
        year: 0
      }, token: this.Userdata.token
    } as SendData;
    this._TekStaticsService.Get5Behavior(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Absent = response;
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
