import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-edit-supervisor',
  templateUrl: './edit-supervisor.component.html',
  styleUrls: ['./edit-supervisor.component.css']
})
export class EditSupervisorComponent {
  apierror: string = '';
  OldTeacherIds: IdNumberNameView[] = [];
  NewTeacherIds: IdNumberNameView[] = [];
  NewTeacherId: number = 0;
  OldTeacherId: number = 0;
  constructor(private _TeacherService: TeacherService, private _Share: ShareService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.getSupers();
  }
    getSupers(){
      this._Share.changeisloading(true);
      let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
      this._TeacherService.GetSupervisors(senddata).subscribe({
        next: (response) => {
          if (response) {
            this.OldTeacherIds = response;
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
    GetSubTeachers() {
      this._Share.changeisloading(true);
      let senddata: SendData = { request: this.OldTeacherId, token: this.Userdata.token };
      this._TeacherService.GetNonSupervisors(senddata).subscribe({
        next: (response) => {
          if (response) {
            this.NewTeacherIds = response;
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
  ViewAlert() {
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ConfirmDelete() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request:{
      oldTeacherId: this.OldTeacherId,
      newTeacherId: this.NewTeacherId
    }, token: this.Userdata.token };
    this._TeacherService.ChangeSupervisor(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.getSupers();
          this.apierror=response.message;
          this.NewTeacherId=undefined!;
          this.OldTeacherId=undefined!;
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
