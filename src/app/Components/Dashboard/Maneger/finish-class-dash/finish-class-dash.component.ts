import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, StudentScoreData } from 'src/app/Interface/score';
import { FinishClassDashView, StudentForClassView, TeacherClassesView } from 'src/app/Interface/teacher';
import { DashboardService } from 'src/app/Services/dashboard.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { ScoreService } from 'src/app/Services/score.service';



@Component({
  selector: 'app-finish-class-dash',
  templateUrl: './finish-class-dash.component.html',
  styleUrls: ['./finish-class-dash.component.css']
})
export class FinishClassDashComponent {
  apierror: string = '';
  Userdata: User = {} as User;
  Average: StudentScoreData = undefined!;


  Months: IdNumberNameView[] = [
    { id: 1, name: 'يناير' },
    { id: 2, name: 'فبراير' },
    { id: 3, name: 'مارس' },
    { id: 4, name: 'ابريل' },
    { id: 5, name: 'مايو' },
    { id: 6, name: 'يونيو' },
    { id: 7, name: 'يوليو' },
    { id: 8, name: 'اغسطس' },
    { id: 9, name: 'سبتمبر' },
    { id: 10, name: 'اكتوبر' },
    { id: 11, name: 'نوفمبر' },
    { id: 12, name: 'ديسمبر' }
  ];
  month: number = 0;
  subjectId: number = 0;
  Subjects: StudentForClassView[] = [];
  Weeks: string[] = [];
  data: FinishClassDashView[] = [];
  private subscription1: Subscription = new Subscription();
  constructor(private _Share: ShareService, private _Dashboard :DashboardService, private _Helper :HelperService , private _ScoreService: ScoreService) { }
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetSubjects();
  }
  GetSubjects() {
    this._Share.changeisloading(true);
    this._Helper.GetSubjects({ request:null,token:this.Userdata.token} as SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Subjects = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  onSearch() {
    this._Share.changeisloading(true);
    let SendData = { request: {
      subjectId: this.subjectId,
      schoolId:this.Userdata.schoolId,
      month: this.month
    }, token: this.Userdata.token } as SendData;
    this._Dashboard.FinishClassDashData(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Weeks = response.weeks;
          this.data = response.data;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this.Weeks = [];
          this.data = [];
        this._Share.changeisloading(false);
      }
    }); 
  }

//

  GetAverage(wid:number,cid:number,sid:number) {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        classId: cid,
        weekId: wid,
        subjectId: sid
      }, token: this.Userdata.token
    } as SendData;
    this._ScoreService.GetAverageForClassReports(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Average = response;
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
