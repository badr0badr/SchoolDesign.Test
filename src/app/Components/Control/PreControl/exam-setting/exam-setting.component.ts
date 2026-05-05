import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { AdvErrorResponce, CertificateSettingData } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ReportsService } from 'src/app/Services/reports.service';
import { ShareService } from 'src/app/Services/share.service';

@Component({
  selector: 'app-exam-setting',
  templateUrl: './exam-setting.component.html',
  styleUrls: ['./exam-setting.component.css'],
})
export class ExamSettingComponent {
  ClassesNames: string[] = [];
  apierror = '';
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
  WeekId: number = 0;
  WeekIds: IdNumberNameView[] = [];
  CertificateSetting: CertificateSettingData[] = [];
  SaveErrors: AdvErrorResponce = undefined!;
  AddCertificateform: FormGroup = new FormGroup({
    ClassName: new FormControl(null, [Validators.required]),
    WeekId: new FormControl(null, [Validators.required]),
    Month: new FormControl(null, [Validators.required]),
  });

  constructor(private _Share: ShareService, private _HelperService: HelperService, private _ReportService: ReportsService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
    this.GetWeeks();
    this.GetCertificateSettings();
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetClassesNames(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ClassesNames = response;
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
  GetCertificateSettings() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._ReportService.GetCertificateSettings(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.CertificateSetting = response;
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
  StartExam(cfid: number) {
    this._Share.changeisloading(true);
    this.apierror = '';
    this.SaveErrors = undefined!;
    let SendData = { request: cfid, token: this.Userdata.token } as SendData;
    this._ReportService.StartExamSave(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            alert(response.message);
            this._Share.changeisloading(false);
            this.GetCertificateSettings();
          }
          else {
            this.SaveErrors = response;
            this._Share.changeisloading(false);
          }
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  DeleteCertificateSetting(cfid: number) {
    this._Share.changeisloading(true);
    this.apierror = '';
    this.SaveErrors = undefined!;
    let SendData = { request: cfid, token: this.Userdata.token } as SendData;
    this._ReportService.DeleteCertificateSetting(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            alert(response.message);
            this._Share.changeisloading(false);
            this.GetCertificateSettings();
          }
          else {
            this.apierror = response.message;
            this._Share.changeisloading(false);
          }
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  AddCertificateSetting(dataform: FormGroup) {
    this._Share.changeisloading(true);
    this.apierror = '';
    this.SaveErrors = undefined!;
    let SendData = {
      request: {
        className: dataform.value.ClassName,
        schoolId: this.Userdata.schoolId,
        weekId: dataform.value.WeekId,
        month: dataform.value.Month,
      }, token: this.Userdata.token
    } as SendData;
    this._ReportService.AddCertificateSetting(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            alert(response.message);
            dataform.reset();
            this._Share.changeisloading(false);
            this.GetCertificateSettings();
          }
          else {
            this.apierror = response.message;
            this._Share.changeisloading(false);
          }
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  Createertificate(cfid: number){
    this._Share.changeisloading(true);
    this.apierror = '';
    this.SaveErrors = undefined!;
    let SendData = { request: cfid, token: this.Userdata.token } as SendData;
    console.log(SendData);
    this._ReportService.CreateCertificate(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            alert(response.message);
            this._Share.changeisloading(false);
            this.GetCertificateSettings();
          }
          else {
            this.SaveErrors = response;
            this._Share.changeisloading(false);
          }
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
