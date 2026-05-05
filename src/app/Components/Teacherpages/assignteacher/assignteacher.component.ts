import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, IdStringNameView } from 'src/app/Interface/score';
import { AssignTeacherView } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-assignteacher',
  templateUrl: './assignteacher.component.html',
  styleUrls: ['./assignteacher.component.css']
})
export class AssignteacherComponent {
  ClassIds: IdNumberNameView[] = [];
  ClassId: number = 0;
  TeacherIds: Users[] = [];
  TeacherId: number = 0;
  SubjectIds: IdNumberNameView[] = [];
  SubjectId: number = 0;
  apierror: string = '';
  DeleteAssignId: number = 0;
  AssignIds: AssignTeacherView[] = [];
  constructor(private _Share: ShareService, private _TeacherService: TeacherService, private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetSubject();
    this.GetTeacher();
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        subjectId: this.SubjectId,
        schoolId: this.Userdata.schoolId
      }, token: this.Userdata.token
    } as SendData;
    this._TeacherService.GetUnAssignClasses(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ClassIds = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetSubject() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.id, token: this.Userdata.token } as SendData;
    this._HelperService.GetSubjectsSupervisior(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.SubjectIds = response;
          this.SubjectId = this.SubjectIds[0]?.id || 0;
          this._Share.changeisloading(false);
          this.GetAssigns();
          this.GetClasses();
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  GetTeacher() {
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
  AddAssign() {
    this._Share.changeisloading(true);
    let AssignTeacher = {
      teacherId: this.TeacherId,
      classId: this.ClassId,
      subjectId: this.SubjectId
    };
    let SendData = { request: AssignTeacher, token: this.Userdata.token } as SendData;
    console.log(SendData);
    this._TeacherService.AssignTeacherToClass(SendData).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            alert('تم التعيين بنجاح');
            this._Share.changeisloading(false);
            this.GetClasses();
            this.GetAssigns();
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
  GetAssigns() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        subjectId: this.SubjectId,
        schoolId: this.Userdata.schoolId
      }, token: this.Userdata.token
    } as SendData;
    this._TeacherService.GetAssignTeacher(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.AssignIds = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  VAlert: boolean = false;
  ViewAlert(AssignId: number) {
    this.DeleteAssignId = AssignId;
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ConfirmDelete() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.DeleteAssignId, token: this.Userdata.token };
    this._TeacherService.DeleteAssign(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this._Share.changeisloading(false);
          this.GetClasses();
          this.GetAssigns();
        } else {
          this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err: any) => {
        this._Share.changeisloading(false);
        this.apierror = err.error.message;
        if (err.error.errors) {
          this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
        }
      }
    })
    this.VAlert = false;
  }
}
