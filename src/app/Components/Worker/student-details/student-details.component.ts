import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { ClassStudentsView, IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css']
})
export class StudentDetailsComponent {
  apierror: string = '';
  ClassIds: IdNumberNameView[] = [];
  Students: ClassStudentsView[] = [];
  ClassId: number = 0;
  constructor(private _StudentService: StudentService, private _Share: ShareService, private _HelperService: HelperService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
  }
  //////////////All
  GetClasses() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._HelperService.GetClasses(senddata).subscribe({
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
  Getstudents() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.ClassId, token: this.Userdata.token };
    this._StudentService.GetClassStudents(senddata).subscribe({
      next: (response) => {
        if (response) {
          this.Students = response;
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
