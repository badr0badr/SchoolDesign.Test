import { ShareService } from 'src/app/Services/share.service';
import { User, Users } from './../../../Interface/auth';
import { Component } from '@angular/core';
import { HelperService } from 'src/app/Services/helper.service';
import { TeacherService } from 'src/app/Services/teacher.service';
import { Subscription } from 'rxjs';
import { SendData } from 'src/app/Interface/data';

@Component({
  selector: 'app-add-quality-control',
  templateUrl: './add-quality-control.component.html',
  styleUrls: ['./add-quality-control.component.css']
})
export class AddQualityControlComponent {
  apierror: string = '';
  Teachers: Users[] = [];
  TeacherId: number = 0;
  qualityControl: string = '';
  constructor(private _TeacherService: TeacherService, private _Share: ShareService, private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetTeachers();
    this.GetQuality();
  }
  GetTeachers() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._TeacherService.GetAllWorkers(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.Teachers = response;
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
  GetQuality() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._TeacherService.GetQualityControlTeacherName(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.qualityControl = response.name;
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


  SaveQuality() {
    this.apierror = '';
    if (this.TeacherId === 0) {
      this.apierror = 'يجب اختيار مسئول تعليم';
      return;
    }
    this._Share.changeisloading(true);
    let senddata: SendData = {
      request: {
        schoolId: this.Userdata.schoolId,
        teacherId: this.TeacherId
      }, token: this.Userdata.token
    };
    this._TeacherService.ChangeQualityControl(senddata).subscribe({
      next: (response) => {
        if (response) {
          if (response.status === 200) {
            this.apierror = response.message;
            this.GetQuality();
            this._Share.changeisloading(false);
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
