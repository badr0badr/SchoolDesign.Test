import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { Role } from 'src/app/Interface/teacher';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-add-pa',
  templateUrl: './add-pa.component.html',
  styleUrls: ['./add-pa.component.css']
})
export class AddPAComponent {
  apierror: string = '';
  addteacherform: FormGroup = new FormGroup({
    name: new FormControl(null, [Validators.maxLength(400), Validators.minLength(3), Validators.required]),
    RoleId: new FormControl(0, [Validators.required])
  });
  constructor(private _AuthService: TeacherService, private _Share: ShareService) { }
  PAs: { name: string; id: number }[] = [];
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetPA();
  }
  addteacher(dataform: FormGroup) {
    this._Share.changeisloading(true);
    if (dataform.valid) {
      let senddata: SendData = { request: {
         name: dataform.value.name,
         schoolId: this.Userdata.schoolId,
         roleId: dataform.value.RoleId
         }, token: this.Userdata.token };
      this._AuthService.AddPA(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            alert('تم إضافة الموظف بنجاح');
            dataform.reset();
            this.GetPA();
            this._Share.changeisloading(false);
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
    }
  }
  GetPA() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Userdata.schoolId, token: this.Userdata.token };
    this._AuthService.GetPA(senddata).subscribe({
      next: (response) => {
        this.PAs = response;
        this._Share.changeisloading(false);
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
  Deleteid: number = 0;
  VAlert: boolean = false;
  ViewAlert(id: number) {
    this.Deleteid = id;
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ConfirmDelete() {
    this._Share.changeisloading(true);
    let senddata: SendData = { request: this.Deleteid, token: "" };
    this._AuthService.DeletePA(senddata).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.GetPA();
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
