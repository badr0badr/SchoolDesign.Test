import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { StudentWeeklyReportData } from 'src/app/Interface/dashboard';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { TeacherClassesView } from 'src/app/Interface/teacher';
import { DashboardService } from 'src/app/Services/dashboard.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-mweekly-report',
  templateUrl: './mweekly-report.component.html',
  styleUrls: ['./mweekly-report.component.css']
})
export class MWeeklyReportComponent {
  constructor(private _Share: ShareService, private _TeacherService: TeacherService,
     private _Dashboard: DashboardService ,private _HelperService: HelperService) { }
  apierror: string = '';
  TeacherIds: Users[] = [];
  TeacherId: number = 0;
  WeekId: number = 0;
  WeekIds: IdNumberNameView[] = [];
  Students: StudentWeeklyReportData[] = [];
  FileName: string = '';
  TeacherClassesIds: TeacherClassesView[] = [];
  TeacherClassesId: TeacherClassesView = { id: 0, classFullId: '', classId: 0, subjectId: 0, subjectName: '',level:0 }
  TCID: number = 0;
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetTeachers();
    this.GetAllWeeks();
  }
  GetTeachers() {
    this._Share.changeisloading(true);
     let SendData = { request: this.Userdata.id, token: this.Userdata.token } as SendData;
    this._TeacherService.GetTeachers(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.TeacherIds = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    })
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.TeacherId, token: this.Userdata.token } as SendData;
    this._HelperService.GetTeacherClasses(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.TeacherClassesIds = response;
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
  changeTC() {
    let index = this.TeacherClassesIds.findIndex(p => p.id == this.TCID);
    if (index > -1) {
      this.TeacherClassesId = this.TeacherClassesIds[index];
    }
  }
  GetReport() {
    this.Students = [];
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        userId: this.Userdata.id,
        teacherClassesId: this.TCID,
        weekId: this.WeekId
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
  GetAllWeeks() {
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
  Download(): void {
    this._HelperService.DownloadFile(this.FileName).subscribe({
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
