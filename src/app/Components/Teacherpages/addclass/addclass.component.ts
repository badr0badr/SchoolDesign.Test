import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView, IdStringNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import { StudentService } from 'src/app/Services/student.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-addclass',
  templateUrl: './addclass.component.html',
  styleUrls: ['./addclass.component.css']
})
export class AddclassComponent {
  apierror: string = '';
  ClassIds: IdNumberNameView[] = [];
  Grads: string[] = ['الإبتدائى', 'الإعدادى', 'الثانوى'];
  Class: string[] = [
    'الاول',
    'الثاني',
    'الثالث',
    'الرابع',
    'الخامس',
    'السادس'];
  DeleteClassid: number = 0;
  addclassform: FormGroup = new FormGroup({
    ClassNumber: new FormControl(null, [Validators.min(1), Validators.required]),
    ClassId: new FormControl(null),
    GradId: new FormControl(null)
  });
  constructor(private _TeacherService: TeacherService, private _Share: ShareService,
     private _StudentService: StudentService,private _HelperService: HelperService) { }
  private subscription1: Subscription = new Subscription();
  Userdata: User = {} as User;
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
  }
  addclass(dataform: FormGroup) {
    this._Share.changeisloading(true);
    if (dataform.valid) {
      let senddata: SendData = {
        request: {
          schoolId: this.Userdata.schoolId,
          classId: dataform.value.ClassId,
          gradId: dataform.value.GradId,
          classNumber: dataform.value.ClassNumber
        }, token: this.Userdata.token
      };
      this._TeacherService.AddClass(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            this._Share.changeisloading(false);
            this.GetClasses();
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
  }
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
  VAlert: boolean = false;
  ViewAlert(classid: number) {
    this.DeleteClassid = classid;
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ConfirmDelete() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.DeleteClassid, token: this.Userdata.token };
    this._StudentService.DeleteClass(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.GetClasses();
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
