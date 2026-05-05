import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { SubjectClassShareView } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { SupervisorService } from 'src/app/Services/supervisor.service';

@Component({
  selector: 'app-add-subject-share',
  templateUrl: './add-subject-share.component.html',
  styleUrls: ['./add-subject-share.component.css']
})
export class AddSubjectShareComponent {
  constructor(private _Share: ShareService, private _HelperService: HelperService, private _SupervisorService: SupervisorService) { }
  ClassNames: string[] = [];
  SubjectIds: IdNumberNameView[] = [];
  apierror: string = '';
  ClassName: string = '';
  SubjectId: number = 0;
  ShareAmount: number = 0;
  SubjectClassShare: SubjectClassShareView = undefined!;
  IsValid: boolean = false;
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetClasses();
    this.GetSubjects();
  }
  GetClasses() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetClassesNames(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.ClassNames = response;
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
    let SendData = { request: this.Userdata.schoolId, token: this.Userdata.token } as SendData;
    this._HelperService.GetSubjectsInSchool(SendData).subscribe({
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
  GetSubjectShare() {
    this._Share.changeisloading(true);
    let SendData = { request: this.ClassName, token: this.Userdata.token } as SendData;
    this._SupervisorService.GetSubjectShareForClass(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.SubjectClassShare = response;
          this._Share.changeisloading(false);
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
    this.ChangeIsValid();
  }
  ChangeIsValid() {
    if (this.ClassName === '' || this.SubjectId === 0 || this.ShareAmount < 0)
      this.IsValid = false;
    else this.IsValid = true;
  }
  SaveShare() {
    this._Share.changeisloading(true);
    let SendData = { request: {
      subjectId:this.SubjectId,
      className:this.ClassName,
      shareAmount:this.ShareAmount
    }, token: this.Userdata.token } as SendData;
    this._SupervisorService.AddOrUpdateClassSubjectShare(SendData).subscribe({
      next: (response) => {
        if (response) {
          if(response.status===200)
          {
            this.apierror = '';
            this.GetSubjectShare();
          }
          else
            {
              this.apierror = response.message;
            }
          }
          this._Share.changeisloading(false);
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }
}
