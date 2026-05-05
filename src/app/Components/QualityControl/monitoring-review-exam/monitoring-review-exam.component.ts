import { Component, ElementRef, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { MonitotExamGradesDataDetails, MonitotGradesDetails, SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TekStaticsService } from 'src/app/Services/tek-statics.service';

@Component({
  selector: 'app-monitoring-review-exam',
  templateUrl: './monitoring-review-exam.component.html',
  styleUrls: ['./monitoring-review-exam.component.css']
})
export class MonitoringReviewExamComponent {
  constructor(private _Share: ShareService, private _HelperService: HelperService, private _TekStaticsService: TekStaticsService) { }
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
  MonitorData: MonitotGradesDetails = undefined!;
  MonitorScore: MonitotExamGradesDataDetails = undefined!;
  apierror: string = '';
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  @ViewChild('targetElement') target!: ElementRef;

  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
  }

  GetMonitorGrades() {
    this._Share.changeisloading(true);                 
    let savedata = {
      Month: this.Month,
      schoolId: this.Userdata.schoolId,
    };
    let SendData = { request: savedata, token: this.Userdata.token } as SendData;
    this._TekStaticsService.GetMonitorExamGrades(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.MonitorData = response;
          this.apierror = '';
          this._Share.changeisloading(false);
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

  GetScores(sid: number, cid: number) {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        subjectId: sid,
        classId: cid,
        month:this.Month
      }, token: this.Userdata.token
    } as SendData;
    this._TekStaticsService.MonitorExamGradesData(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.MonitorScore = response;
          this.apierror = '';
          this._Share.changeisloading(false);
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

  CancelView() {
    this.MonitorScore = undefined!;
  }

  RestSave(sid: number, cid: number, tname: string) {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        subjectId: sid,
        classId: cid
      }, token: this.Userdata.token
    } as SendData;
    this._TekStaticsService.RestMonitorExamGrades(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            this.GetMonitorGrades();
            this.MonitorScore = undefined!;
            alert('تم إرجاع الفصل الي المعلم : ' + tname);
            this._Share.changeisloading(false);
          }
          else
            this.apierror = response.message;
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

  ComfirmSave(sid: number, cid: number) {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        subjectId: sid,
        classId: cid,
        month:this.Month
      }, token: this.Userdata.token
    } as SendData;
    this._TekStaticsService.ConfirmMonitorExamGrades(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = '';
            this.GetMonitorGrades();
            this.MonitorScore = undefined!;
            alert('تم مراجعة الفصل');
            this._Share.changeisloading(false);
          }
          else
            this.apierror = response.message;
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
