import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { TekStaticsService } from 'src/app/Services/tek-statics.service';

@Component({
  selector: 'app-sheets',
  templateUrl: './sheets.component.html',
  styleUrls: ['./sheets.component.css']
})
export class SheetsComponent {
  constructor(private _Share: ShareService, private _Tek: TekStaticsService, private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ClassIds: IdNumberNameView[] = [];
  ClassId: number = 0;
  apierror: string = '';
  Absent: string = '';
  Score: string = '';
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
  IsActive: boolean = false;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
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
  GetPDF() {
    this.apierror = '';
    this.IsActive=false;
    if (this.ClassId === 0 || this.Month === 0) {
      this.apierror = "اختر الفصل و الشهر";
      return;
    }
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        classId: this.ClassId,
        month: this.Month
      }, token: this.Userdata.token
    } as SendData;
    this._Tek.GetClassSheets(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Score = response.scoreSheet;
          this.Absent = response.absentSheet;
          this.IsActive=true;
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
  Download(data: string) {
    if (data === "Score") {
      this._HelperService.DownloadFile(this.Score).subscribe({
        next: (response: Blob) => {
          if (response) {
            const Url = window.URL.createObjectURL(response);
            const a = document.createElement('a');
            a.href = Url;
            this._Share.changeisloading(false);
            a.download = this.Score;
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
    else if (data === "Absent") {
      this._HelperService.DownloadFile(this.Absent).subscribe({
        next: (response: Blob) => {
          if (response) {
            const Url = window.URL.createObjectURL(response);
            const a = document.createElement('a');
            a.href = Url;
            this._Share.changeisloading(false);
            a.download = this.Absent;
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
}
