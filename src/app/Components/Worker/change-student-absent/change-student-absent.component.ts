import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-change-student-absent',
  templateUrl: './change-student-absent.component.html',
  styleUrls: ['./change-student-absent.component.css']
})
export class ChangeStudentAbsentComponent {
  constructor(private _Share: ShareService, private _StudentService: StudentService
    , private _ScoreService: ScoreService, private _HelperService:HelperService) { }
  apierror: string = '';
  ClassIds: IdNumberNameView[] = [];
  StudentIds: IdNumberNameView[] = [];
  ClassId: number = 0;
  StudentId: number = 0;
  Userdata: User = {} as User;
  DateStart: string = '';
  DateEnd: string = '';
  Reason: string = '';
  Isinterval = false;
  private subscription1: Subscription = new Subscription();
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
          this.apierror = '';
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetStudents() {
    this._Share.changeisloading(true);
    let SendData = { request: this.ClassId, token: this.Userdata.token } as SendData;
    this._HelperService.GetStudent(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.StudentIds = response;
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
  SaveAbsent() {
    this._Share.changeisloading(true);
    let SendData = {} as SendData;
    if (this.Isinterval) {
      SendData = {
        request: {
          studentId: this.StudentId,
          startDate: this.DateStart,
          endDate: this.DateEnd,
          reason: this.Reason
        }, token: this.Userdata.token
      } as SendData;
    }
    else {
      SendData = {
        request: {
          studentId: this.StudentId,
          startDate: this.DateStart,
          endDate: this.DateStart,
          reason: this.Reason
        }, token: this.Userdata.token
      } as SendData;
    }

    this._StudentService.EditStudentAbsentDays(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this._Share.changeisloading(false);
            this.apierror = response.message;

          } else {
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
}
