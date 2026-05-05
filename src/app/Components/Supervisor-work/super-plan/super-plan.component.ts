import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/Interface/auth';
import { SendData } from 'src/app/Interface/data';
import { IdNumberNameView } from 'src/app/Interface/score';
import { MapDetails, SubjectMapDetails } from 'src/app/Interface/teacher';
import { HelperService } from 'src/app/Services/helper.service';
import { ShareService } from 'src/app/Services/share.service';
import { SupervisorService } from 'src/app/Services/supervisor.service';

@Component({
  selector: 'app-super-plan',
  templateUrl: './super-plan.component.html',
  styleUrls: ['./super-plan.component.css']
})
export class SuperPlanComponent {
  SubjectIds: IdNumberNameView[] = [];
  SubjectId: number = 0;
  apierror: string = '';
  FileName: string = '';
  Details: SubjectMapDetails = undefined!;
  constructor(private _Share: ShareService, private _SupervisorService: SupervisorService,
    private _HelperService: HelperService) { }
  Userdata: User = {} as User;
  private subscription1: Subscription = new Subscription();
  ngOnInit(): void {
    this.subscription1 = this._Share.UserData.subscribe((section) => {
      this.Userdata = section;
    });
    this.GetSubject();
  }

  GetSubject() {
    this._Share.changeisloading(true);
    let SendData = { request: this.Userdata.id, token: this.Userdata.token } as SendData;
    this._HelperService.GetSubjectsSupervisior(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.SubjectIds = response;
          this.SubjectId = this.SubjectIds[0]?.id || 0;
          this.GetAssigns();
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

  GetAssigns() {
    this._Share.changeisloading(true);
    let SendData = { request: {
      schoolId: this.Userdata.schoolId,
      subjectId: this.SubjectId
    }, token: this.Userdata.token } as SendData;
    this._SupervisorService.SubjectMap(SendData).subscribe({
      next: (response) => {
        if (response) {
          this.Details = response;
          this.FileName = response.reportName;  
          this._Share.changeisloading(false);
        }
      },
      error: (err) => {
        this.apierror = err.error.message;
        this._Share.changeisloading(false);
      }
    });

  }

Download(): void {
    this._HelperService.DownloadFile(this.FileName).subscribe({
      next: (response: Blob) => {
        if (response) {
          const Url = window.URL.createObjectURL(response);
          const a = document.createElement('a');
          a.href = Url;
          this._Share.changeisloading(false);
          a.download = this.FileName;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(Url);
          a.remove();
          this.apierror = '';
        }
      },
      error: (err) => {
        this.apierror = 'Download Failed' + err.error.message;
        this._Share.changeisloading(false);
      }
    });
  }

}
