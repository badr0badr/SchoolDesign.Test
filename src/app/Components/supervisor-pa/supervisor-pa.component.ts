import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { DailySuperView, IdNumberNameView, IdStringNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { SupervisorService } from 'src/app/Services/supervisor.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-supervisor-pa',
  templateUrl: './supervisor-pa.component.html',
  styleUrls: ['./supervisor-pa.component.css']
})
export class SupervisorPaComponent {

  constructor(private _SupervisorService: SupervisorService, private _Share: ShareService, private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  apierror: string = '';
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
  }

  supervisionType: string = undefined!;
  Teashers: IdNumberNameView[] = [];
  Classes: IdNumberNameView[] = [];
  TeacherId: number = 0;
  ClassId: number = 0;
  Day: string = "";
  GeneralSuper: IdStringNameView[] = [];
  DailySuper: DailySuperView[] = [];

  ChangesupervisionType(type: string) {
    this.supervisionType = type;
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        superType: type
      }, token: this.Userdata.token
    } as SendData;
    this._SupervisorService.GetTeachers(SendData).subscribe({
      next: (response) => {
        this.Teashers = response;
        this._Share.changeisloading(false);
        if (type === 'daily')
          this.GetDailySupervision();
        else
          this.GetGeneralSupervision();
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetClasses(SendData).subscribe({
      next: (response) => {
        this.Classes = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  GetDailySupervision() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._SupervisorService.DailySupervision(SendData).subscribe({
      next: (response) => {
        this.DailySuper = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  GetGeneralSupervision() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._SupervisorService.GeneralSupervision(SendData).subscribe({
      next: (response) => {
        this.GeneralSuper = response;
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
  ModifyData() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        teacherId: this.TeacherId,
        day: this.Day,
        classId: this.ClassId,
        superType: this.supervisionType
      }, token: this.Userdata.token
    } as SendData;
    this._SupervisorService.ModifySupervision(SendData).subscribe({
      next: (response) => {
        if (response.status === 200) {
          if (this.supervisionType === 'daily')
            this.GetDailySupervision();
          else
            this.GetGeneralSupervision();
        } else {
          this.apierror = response.message;
        }
        this._Share.changeisloading(false);
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
        this._Share.changeisloading(false);
      }
    })
  }
}
