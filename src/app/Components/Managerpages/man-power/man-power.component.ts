import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User, Users } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-man-power',
  templateUrl: './man-power.component.html',
  styleUrls: ['./man-power.component.css']
})
export class ManPowerComponent {
  constructor(private _TeacherService: TeacherService, private _Share: ShareService) { }
  apierror: string = '';
  Userdata: User = {} as User;
  Teachers:Users[]=[];
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetTeachers();
  }
    GetTeachers(){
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
}
