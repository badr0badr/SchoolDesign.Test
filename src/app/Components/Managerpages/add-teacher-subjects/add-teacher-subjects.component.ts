import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-add-teacher-subjects',
  templateUrl: './add-teacher-subjects.component.html',
  styleUrls: ['./add-teacher-subjects.component.css']
})
export class AddTeacherSubjectsComponent {
  apierror: string = '';
  TeacherIds: IdNumberNameView[] = [];
  SubjectIds: IdNumberNameView[] = [];
  AllTeacherSubjects: IdNumberNameView[] = [];
  DeleteTeacherSubject: number = 0;
  TeacherId: number = 0;
  SubjectId: number = 0;
  constructor(private _TeacherService: TeacherService, private _Share: ShareService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.getSupers();
    this.GetSubjects();
  }
  addSubject() {
    this._Share.changeisloading(true);
      let senddata: SendData = {
        request: {
          teacherId: this.TeacherId,
          subjectId: this.SubjectId,
        }, token: this.Userdata.token
      };
      this._TeacherService.AddSuperSubjects(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            this.apierror = response.message;
            this._Share.changeisloading(false);
            this.GetAllSubjects();
            this.GetSubjects();
          } else {
            this.apierror = response.message;
            this._Share.changeisloading(false);
          }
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
  GetAllSubjects() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.TeacherId, token: this.Userdata.token };
    this._TeacherService.GetSuperSubjects(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.AllTeacherSubjects = response;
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
  getSupers(){
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._TeacherService.GetSupervisors(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.TeacherIds = response;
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
  GetSubjects() {
    this._Share.changeisloading(true);
        let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._TeacherService.SpeareSubjects(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.SubjectIds = response;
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
  VAlert: boolean = false;
  ViewAlert(classid: number) {
    this.DeleteTeacherSubject = classid;
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ConfirmDelete() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.DeleteTeacherSubject, token: this.Userdata.token };
    this._TeacherService.DeleteSuperSubjects(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.GetAllSubjects();
          this._Share.changeisloading(false);
        } else {
          this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
    this.VAlert = false;
  }
}
