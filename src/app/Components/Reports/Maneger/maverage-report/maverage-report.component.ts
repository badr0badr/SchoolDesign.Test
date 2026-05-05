import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { AverageReportData } from 'src/app/Interface/dashboard';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { TeacherClassesView } from 'src/app/Interface/teacher';
import { DashboardService } from 'src/app/Services/dashboard.service';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-maverage-report',
  templateUrl: './maverage-report.component.html',
  styleUrls: ['./maverage-report.component.css']
})
export class MaverageReportComponent {
constructor(private _Share: ShareService, private _TeacherService: TeacherService
  ,private _Dashboard: DashboardService,private _HelperService:HelperService) { }
  apierror: string = '';
    TeacherIds: Users[] = [];
    TeacherId: number = 0;
  AverageReport: AverageReportData[] = [];
  Month: number = 0;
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
  TeacherClassesIds: TeacherClassesView[] = [];
  TeacherClassesId: TeacherClassesView = { id: 0, classFullId: '', classId: 0, subjectId: 0, subjectName: '',level:0 }
  TCID: number = 0;
  FileName: string = '';
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetTeachers();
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
    this.AverageReport = [];
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        userId: this.Userdata.id,
        teacherClassesId: this.TCID,
        weekId: this.Month
      }, token: this.Userdata.token
    } as SendData;
    this._Dashboard.GetAverageReport(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.AverageReport = response.averageReport;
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
        this.apierror = 'Download Failed ' + err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
