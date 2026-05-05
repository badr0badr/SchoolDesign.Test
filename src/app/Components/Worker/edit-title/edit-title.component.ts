import {  SharePowerview } from './../../../Interface/score';
import { TeacherService } from './../../../Services/teacher.service';
import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { SupervisorService } from 'src/app/Services/supervisor.service';


@Component({
  selector: 'app-edit-title',
  templateUrl: './edit-title.component.html',
  styleUrls: ['./edit-title.component.css']
})
export class EditTitleComponent {
  TitleId: number = 0;
  TeacherId: number = 0;
  TitleIds: IdNumberNameView[] = [];
  TeacherIds: IdNumberNameView[] = []
  Date: string = '';
  SchoolShare:SharePowerview[]=[];
  apierror: string = '';
  constructor(private _Share: ShareService, private _TeacherService: TeacherService,
    private _HelperService: HelperService, private _SupervisorService:SupervisorService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetTeachersData();
    this.GetTeacher();
    this.GetTitle();
  }

  GetTeacher() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetTeacher(SendData).subscribe({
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

  GetTitle() {
    this._Share.changeisloading(true);
    this._HelperService.GetTitle().subscribe({
      next: (response) => {
        if (response) {
          this.TitleIds = response;
          this._Share.changeisloading(false);
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    })
  }
  AddTitle() {
    this._Share.changeisloading(true);
    let SendData = {
      request: {
        id: this.TeacherId,
        titleId: this.TitleId,
        titleDate: this.Date
      }, token: this.Userdata.token
    } as SendData;
    this._TeacherService.EditTeacher(SendData).subscribe({
      next: (response) => {
        if (response.status === 200) {
          alert('تم إضافة المعلم بنجاح');

          this.GetTeachersData();
          this._Share.changeisloading(false);
        } else {
          this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },

      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    })
  }

  GetTeachersData() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._SupervisorService.SchoolSharePower(SendData).subscribe({
      next: (response) => {
        if (response) {
              console.log(response);
          this.SchoolShare = response.tShare;
          this._Share.changeisloading(false);
        }
      },
      error: (err: any) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    })

  }

}
