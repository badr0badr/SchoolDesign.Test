import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { FinishClassDashView, StudentForClassView } from 'src/app/Interface/teacher';
import { DashboardService } from 'src/app/Services/dashboard.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentWeeklyReportData } from 'src/app/Interface/dashboard';
import { TeacherClassesView } from 'src/app/Interface/teacher';
import { TeacherService } from 'src/app/Services/teacher.service';


@Component({
  selector: 'app-main-tdash',
  templateUrl: './main-tdash.component.html',
  styleUrls: ['./main-tdash.component.css']
})
export class MainTDashComponent {
apierror: string = '';
  FileName: string = '';
  Userdata: User = {} as User;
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
  Students: StudentWeeklyReportData[] = [];
  Subjects: StudentForClassView[] = [];
  Weeks: string[] = [];
  data: FinishClassDashView[] = [];
  private subscription1: Subscription = new Subscription();
  constructor(private _Share: ShareService, private _Dashboard :DashboardService, private _Helper :HelperService , private _TeacherService: TeacherService) { }
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetSubjects();
  }
  GetSubjects() {
    this._Share.changeisloading(true);
    this._Helper.GetSubjects({ request: this.Userdata.id, token: this.Userdata.token }).subscribe({
      next: (response) => {
        if (response) {
          this.Subjects = response;
          this.subjectId = this.Subjects[0]?.id || 0;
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
      month: this.month,
      teacherId: this.Userdata.id
    }, token: this.Userdata.token } as SendData;
    this._Dashboard.FinishTeacherClassDashData(SendData).subscribe({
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

  GetReport(classid: number,weekid:number) {
    this.Students = [];
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        userId: this.Userdata.id,
        weekId: weekid,
        classId:classid,
        subjectId:this.subjectId
      }, token: this.Userdata.token
    } as SendData;
    this._Dashboard.GetWeeklyReport(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Students = response.weeklyReport;
          this.FileName = response.reportName;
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

  Download(): void {
    this._Helper.DownloadFile(this.FileName).subscribe({
      next: (response: Blob) => {
        if (response) {
          const Url = window.URL.createObjectURL(response);
          const a = document.createElement('a');
          a.href = Url;
          this._Share.changeisloading(false);
          a.download = this.FileName;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(Url);
          a.remove();
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = 'Download Failed' + err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

}
