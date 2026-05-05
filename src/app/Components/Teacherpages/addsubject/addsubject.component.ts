import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { HelperService } from 'src/app/Services/helper.service';
import { ScoreService } from 'src/app/Services/score.service';
import { ShareService } from 'src/app/Services/share.service';
import { TeacherService } from 'src/app/Services/teacher.service';

@Component({
  selector: 'app-addsubject',
  templateUrl: './addsubject.component.html',
  styleUrls: ['./addsubject.component.css']
})
export class AddsubjectComponent {
apierror: string = '';
  addsubjectform: FormGroup = new FormGroup({
    name: new FormControl(null, [Validators.maxLength(400), Validators.minLength(3), Validators.required]),
  });
  constructor(private _HelperService: HelperService,private _Share: ShareService,private _TeacherService: TeacherService) {  }

DeleteSubjectid:number=0;
SubjectIds:IdNumberNameView[]=[];
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
      this.GetSubjects();
  }
GetSubjects() {
  this._Share.changeisloading(true);
      let SendData = { request: 0, token: this.Userdata.token } as SendData;
  this._HelperService.GetSubjects(SendData).subscribe({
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
  addsubject(dataform: FormGroup) {
    this._Share.changeisloading(true);
    if (dataform.valid) {
      let senddata: SendData = { request: dataform.value.name, token: "" };

      this._TeacherService.AddSubject(senddata).subscribe({
        next: (response) => {
          if (response.status === 200) {
            this._Share.changeisloading(false);
            this.GetSubjects();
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
    VAlert: boolean = false;
  ViewAlert(Subjectid: number) {
    this.DeleteSubjectid = Subjectid;
    if (this.VAlert === true)
      this.VAlert = false
    else
      this.VAlert = true
  }
  ConfirmDelete() {
    // this._Share.changeisloading(true);
    // let senddata: SendData = { request: this.DeleteSubjectid, token: "" };
    // this._ScoreService.DeleteSubject(senddata).subscribe({
    //   next: (response) => {
    //     if (response.status === 200) {
    //       this._Share.changeisloading(false);
    //       this._Share.changeHomeSectionName('');
    //     } else {
    //       this.apierror = response.message;
    //       this._Share.changeisloading(false);
    //     }
    //   },
    //   error: (err: any) => {
    //     this._Share.changeisloading(false);
    //     this.apierror = err.error.message;
    //     if (err.error.errors) {
    //       this.apierror += '\n' + Object.values(err.error.errors).flat().join(', ');
    //     }
    //   }
    // })
  }
}
