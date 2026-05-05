import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';

@Component({
  selector: 'app-transfer-student',
  templateUrl: './transfer-student.component.html',
  styleUrls: ['./transfer-student.component.css']
})
export class TransferStudentComponent {
  FromClassId: number = 0;
  ToClassId: number = 0;
  StudentId: number = 0;
  apierror: string = '';
  ClassIds: IdNumberNameView[] = [];
  StudentIds: IdNumberNameView[] = [];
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

  GetStudents() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.FromClassId, token: this.Userdata.token };
    this._HelperService.GetStudent(senddata).subscribe({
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

  EditStudentClass() {
    if(this.StudentId==0||this.ToClassId==0){
       alert('يجب اختيار الفصل و الطالب');
       return;
    }
    this._Share.changeisloading(true);
    let senddata: SendData = {
      request: {
        id:this.StudentId,
        classId:this.ToClassId
      }, token: this.Userdata.token
    };
    this._StudentService.EditStudentClass(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          alert('تم تعديل الفصل');
          this._Share.changeisloading(false);
          this._Share.changeHomeSectionName('');
        } else {
          this.apierror = response.message;
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    })
  }

}
